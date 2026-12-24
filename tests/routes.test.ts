import {test} from 'node:test'
import assert from 'node:assert/strict'
import {isDisabledPath,navItems} from '../src/data/site.ts'
test('disabled modules include descendants but not prefix collisions',()=>{assert.equal(isDisabledPath('/talks'),true);assert.equal(isDisabledPath('/talks/example'),true);assert.equal(isDisabledPath('/talkshow'),false);assert.equal(isDisabledPath('/'),false)})
test('switches apply to blog descendants; external links are not route switches',()=>{const items=navItems.map(n=>({...n,enabled:n.id!=='blog'}));assert.equal(isDisabledPath('/blog/post',items),true);assert.equal(isDisabledPath('/blogger',items),false);assert.equal(isDisabledPath('/file',[{id:'pdf',path:'/file',label:{en:'PDF',zh:'PDF'},enabled:false,external:true}]),false)})
