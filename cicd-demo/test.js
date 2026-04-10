const {add , subtract} = require('./calculator.js');

test('testing add function',()=>{
        expect(add(3,1)).toBe(4)
});

test('testing subtract function',()=>{
        expect(subtract(3,1)).toBe(2)
});
