import test from 'node:test';import assert from 'node:assert/strict';import {filterActivities,levelFor,rewardFor,rewardKey,checkAnswer} from '../src/services/rules.mjs';
const sample={id:'one',type:'experience',district:'Chinatown',title:'Bakery',description:'Taste pastries',location:{name:'Sample'},theme:'Food & Taste',tags:['Sweet'],cost:{category:'Free',status:'PENDING_VERIFICATION'}};
test('unverified Free never passes a free budget filter',()=>assert.equal(filterActivities([sample],{budget:'Free'}).length,0));
test('English and Chinese interest keywords match curated data',()=>{assert.equal(filterActivities([sample],{query:'美食'}).length,1);assert.equal(filterActivities([sample],{query:'volcano'}).length,0)});
test('Discover and Explore keep their type boundaries',()=>assert.equal(filterActivities([sample],{mode:'explore'}).length,0));
test('five sample base rewards total 90 and reach LV2',()=>{assert.equal(4*rewardFor('experience')+rewardFor('quest'),90);assert.equal(levelFor(90).level,2);assert.equal(levelFor(49).level,1);assert.equal(levelFor(50).level,2)});
test('Quest rejects unknown or incorrect option IDs',()=>{const q={options:[{id:'A'},{id:'C'}],correctOptionId:'C'};assert.equal(checkAnswer(q,'A'),false);assert.equal(checkAnswer(q,'D'),false);assert.equal(checkAnswer(q,'C'),true)});
