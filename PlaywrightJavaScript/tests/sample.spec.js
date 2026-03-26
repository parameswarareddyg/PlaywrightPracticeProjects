const {test,expect}=require('@playwright/test');

test('test1',async({page})=>{
    expect(1).toBe(1);
});

test('test2',async({page})=>{
    expect(200).toBe(201);
});    

test('test3',async({page})=>{
    expect(3).toBe(3);
});

test('test4',async({page})=>{   
    expect("Hello World").toBe("Hello World");
});

test('test5',async({page})=>{
    expect("Playwright").toContain("Play");
});
// test.only('test6',async({page})=>{
//     expect("Playwright").toContain("wright");
// });

test.skip('test7',async({page})=>{
    expect("Playwright").toContain("wright");
});

test('test8',async({page})=>{
    expect(true).toBeTruthy();
});

test('test9',async({page})=>{
    expect(false).toBeFalsy();
});

test('test10',async({page})=>{
    expect(null).toBeNull();
});

test('test11',async({page})=>{
    expect(undefined).toBeUndefined();
});

test('test12',async({page})=>{
    expect(1).toBeGreaterThan(0);
}); 

test('test13',async({page})=>{
    expect(0).toBeLessThan(1);
});

test('test14',async({page})=>{
    expect([1,2,3]).toContain(2);
}); 

test('test15',async({page})=>{
    expect({name:'John',age:30}).toEqual({name:'John',age:30});
});

test('test16',async({page})=>{
    expect('Hello World').toMatch(/World/);
}); 

test('test17',async({page})=>{
    expect('Hello World').toMatch(/^Hello/);
});

test('test18',async({page})=>{
    expect('Hello World').toMatch(/World$/);
});

test('test19',async({page})=>{
    expect('Hello World').toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
});

test('test20',async({page})=>{
    expect('Hello World').toMatch(/^[A-Z][a-z]+ [A-Z][a-z]+$/);
}); 
