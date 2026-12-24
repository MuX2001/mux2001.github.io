# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.3.5", "scikit-learn==1.7.2", "torch==2.7.1"]
# ///
"""Offline SVGP teaching example. Run with Python or uv run scripts/generate_svgp.py.

RoboRacer report §§3.3–3.4, Appendix B. This is a dimensionless scalar
example, independent of the three saved seven-input vehicle models.
Full-batch Adam fits q(u) alone. Kernel, noise and k-means centers stay fixed.
"""
import json
from pathlib import Path

import numpy as np
from sklearn.cluster import KMeans
from threadpoolctl import threadpool_limits
import torch

OUTPUT = Path(__file__).resolve().parents[1] / "public/assets/projects/gp-mppi/svgp.json"
SEED = 23
M = 10
AMPLITUDE, LENGTH, NOISE = 0.78, 0.59, 0.17
JITTER = 1e-6
STEPS = [0, 1, 2, 3, 4, 6, 8, 10, 12, 15, 18, 21, 24, 28, 32, 37, 43, 50,
         60, 72, 86, 104, 127, 156, 192, 240, 300, 400, 550, 750, 1000]


def kernel(x, z):
    return AMPLITUDE**2 * torch.exp(-0.5 * ((x[:, None] - z) / LENGTH)**2)


def data():
    rng = np.random.default_rng(SEED)
    # A gap in coverage makes the difference between latent and observation
    # uncertainty visible. Intervals and observations never change during fitting.
    x = np.sort(np.r_[rng.uniform(-2.72, -0.5, 56), rng.uniform(0.46, 2.72, 64)])
    y = 0.84 * np.sin(2.22 * x - 0.45) + 0.26 * np.cos(3.62 * x + 0.64)
    y += rng.normal(0, NOISE, x.size)
    with threadpool_limits(limits=1):
        centers = KMeans(n_clusters=M, n_init=12, random_state=SEED).fit(x[:, None])
    return torch.tensor(x), torch.tensor(y), torch.tensor(np.sort(centers.cluster_centers_[:, 0]))


def values(tensor):
    return tensor.detach().numpy().round(6).tolist()


def train():
    torch.set_default_dtype(torch.float64)
    torch.set_num_threads(1)
    x, y, z = data()
    grid = torch.linspace(-3, 3, 181)
    L = torch.linalg.cholesky(kernel(z, z) + JITTER * torch.eye(M))

    def projection(points):
        # A = K_XZ (LLᵀ)⁻¹, with conditional variance diag(K_XX - A K_ZX).
        cross = kernel(points, z)
        A = torch.cholesky_solve(cross.T, L).T
        return A, AMPLITUDE**2 - (A * cross).sum(1)

    A, conditional = projection(x)
    B, grid_conditional = projection(grid)
    # Unwhitened q(u) = N(m, CCᵀ). Positive diagonal ensures S is positive definite.
    m = torch.nn.Parameter(torch.zeros(M))
    raw = torch.nn.Parameter(L.tril(-1) + L.diagonal().log().diag())
    optimizer = torch.optim.Adam([{'params': [m]}, {'params': [raw], 'lr': 0.08}], lr=0.04)
    schedule = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=STEPS[-1])
    frames = []
    for step in range(STEPS[-1] + 1):
        C = raw.tril(-1) + raw.diagonal().exp().diag()
        residual = (y - A @ m).square()
        variance = conditional + (A @ C).square().sum(1)
        expected_log_likelihood = -0.5 * (
            (residual + variance) / NOISE**2 + np.log(2 * np.pi * NOISE**2)
        ).sum()
        whitened = torch.linalg.solve_triangular(L, torch.column_stack((C, m)), upper=False)
        kl = 0.5 * (whitened.square().sum() - M) + (L.diagonal().log() - raw.diagonal()).sum()
        elbo = expected_log_likelihood - kl

        if step in STEPS:
            with torch.no_grad():
                S = C @ C.T
                torch.linalg.cholesky(S)
                latent = grid_conditional + (B @ C).square().sum(1)
                # Independent check of the unwhitened marginal formula.
                direct = kernel(grid, grid) + B @ (S - L @ L.T) @ B.T
                torch.testing.assert_close(latent, direct.diagonal())
                assert torch.all(latent >= -1e-12)
                frames.append(dict(
                    iteration=step, elbo=round(elbo.item(), 6),
                    m=values(m), uStd=values(S.diagonal().sqrt()),
                    mean=values(B @ m), std=values(latent.clamp_min(0).sqrt()),
                ))
        if step < STEPS[-1]:
            optimizer.zero_grad()
            (-elbo).backward()
            optimizer.step()
            schedule.step()

    # For a Gaussian likelihood the optimum over q has a closed form. Use it
    # only as a check against the trained model, never as an animation frame.
    with torch.no_grad():
        features = A @ L / NOISE
        precision = torch.eye(M) + features.T @ features
        optimal_m = L @ torch.linalg.solve(precision, features.T @ (y / NOISE))
        optimal_S = L @ torch.linalg.solve(precision, L.T)
        print(f"Max errors vs. variational optimum: m {(m - optimal_m).abs().max():.3g}, "
              f"S {(S - optimal_S).abs().max():.3g}")
        torch.testing.assert_close(m, optimal_m, atol=0.005, rtol=0)
        torch.testing.assert_close(S, optimal_S, atol=0.0005, rtol=0)

    return dict(x=values(x), y=values(y), grid=values(grid), z=values(z), frames=frames,
                kernel=dict(amplitude=AMPLITUDE, length=LENGTH, noise=NOISE, jitter=JITTER))


if __name__ == "__main__":
    result = train()
    OUTPUT.write_text(json.dumps(result, allow_nan=False, separators=(",", ":")) + "\n")
    print(f"{len(result['frames'])} frames, {OUTPUT.stat().st_size} bytes")
