import test from 'node:test';import assert from 'node:assert/strict';import {profile,destination} from '../public/model.js';
test('valid role flows',()=>{assert.equal(profile(' Asha ','student').name,'Asha');assert.equal(destination('mentor'),'Mentor dashboard')});
test('invalid input is rejected',()=>{assert.throws(()=>profile('A','student'));assert.throws(()=>profile('Asha','other'))});
