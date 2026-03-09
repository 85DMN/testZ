import { levelP } from "../src/fitst";

import { changeTo } from "../src/sorted";

test('basic test', () => {
    const list = levelP({name: 'MG', health: 14});
    const result = levelP(list);
    expect(result).toBe('critical')

});

test('basicz test', () => {
    const list = levelP({name: 'MG', health: 20});
    const result = levelP(list);
    expect(result).toBe('wounder')

});

test('basicz_test', () => {
    const list = levelP({name: 'MG', health: 70});
    const result = levelP(list);
    expect(result).toBe('healthy')

});

test('sort_func', () => {
    const myArray = [
        {name: 'мечник', health: 10},
        {name: 'маг', health: 100},
        {name: 'лучник', health: 80},
    ]
    const result = changeTo(myArray);
    expect(result).toEqual([ 
        {name: 'маг', health: 100},  
        {name: 'лучник', health: 80},
        {name: 'мечник', health: 10} 
    ])
})