
// Hooks in Playwright:: 

/*
Hooks -- It is a special method used to perform setup and teardown process. 

// Different hooks in playwright:: 
1. test.beforeAll() -- it will get executed before any testcase 
    if you have 10 test case to be executed in file, beforeAll will execute for one time
    ex: Db connection, initiating logs 
2.  test.beforeEach()**-- it will run before everytest case 
    if you have 10 testcase then it will run for 10 times
    ex: pre-conditions, opening of browser
3. test.afterEach() -- it will get executed after everytest
    ex: closing of the browser. 
4. test.afterAll() -- this will get executed at the end of all testcases 
    ex: report generating, DB connection termination. 

    Execution Order for hooks :: 
    beforeAll >> beforeEach >> afterAll >> afterEach

*/

import {test,expect} from '@playwright/test'

test.beforeEach(async() =>{
    console.log('Before Each');
})
test.afterAll(async() =>{
    console.log('After All');
})
test.afterEach(async() =>{
    console.log('After Each');
})
test.beforeAll(async() =>{
    console.log('Before All');
})

test('test1',async()=>{
    console.log('Testcase 1');
})
test('test2',async() =>{
    console.log('Testcase 2');
})
test('test3',async() =>{
    console.log('Testcase 3');
})