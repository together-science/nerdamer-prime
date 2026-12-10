/* global expect */

const nerdamer = require('../nerdamer.core.js');
require('../Solve');

describe('build', () => {
    const values = [2.1, 3.3, 1];

    it('should honor argument order', () => {
        // Given
        const testCases = [
            {
                given: '-x^2+1',
                params: ['x'],
                one_expected: -3.41,
                two_expected: -3.41,
            },
            {
                given: '-x^2+y',
                params: ['y', 'x'],
                one_expected: -1.1100000000000003,
                two_expected: -8.79,
            },
            {
                given: '5*(cos(x^2)+y)',
                params: ['y', 'x'],
                one_expected: 15.010991793381834,
                two_expected: 9.973108618869924,
            },
            {
                given: 'sec(z)+5*(cos(x^2)+y)',
                params: ['z', 'y', 'x'],
                one_expected: 16.86180751106276,
                two_expected: 17.220709873373476,
            },
            {
                given: '(sec(z)+5*(cos(x^2)+y))^2-x',
                params: ['z', 'y', 'x'],
                one_expected: 282.22055254013253,
                two_expected: 295.5528485429027,
            },
            {
                given: '(x+1)+(y+2)+(z+3)',
                params: ['z', 'y', 'x'],
                one_expected: 12.399999999999999,
                two_expected: 12.4,
            },
            {
                given: '(((x+1)+(y+2))^2+(z+3))^x',
                params: ['z', 'y', 'x'],
                one_expected: 8555.83476461652,
                two_expected: 58.39,
            },
            {
                given: 'sqrt(x)*sqrt(5)',
                params: ['x'],
                one_expected: 3.2403703492039306,
                two_expected: 3.2403703492039306,
            },
            {
                given: 'abs(-x)-x',
                params: ['x'],
                one_expected: 0,
                two_expected: 0,
            },
            {
                given: 'sec(x)+tan(z)^2+ceil(y)',
                params: ['z', 'x', 'y'],
                one_expected: 4.444717164847537,
                two_expected: 2.910896226522566,
            },
            {
                given: 'mod(y,2)',
                params: ['y'],
                one_expected: 0.10000000000000009,
                two_expected: 0.10000000000000009,
            },
            {
                given: 'fact(6)*min(x, y)*z',
                params: ['x', 'z', 'y'],
                one_expected: 1512,
                two_expected: 2376,
            },
            {
                given: '((x+y)^2+(y+2)+(z+3))^(x+y)',
                params: ['x', 'z', 'y'],
                one_expected: 362284798.5739877,
                two_expected: 9072.850179772464,
            },
            {
                given: 'asin(0.2)+atan(0.1)+acosh(y)',
                params: ['y'],
                one_expected: 1.673885717524073,
                two_expected: 1.673885717524073,
            },
            {
                given: '(sin(z)*cos(y))^(tan(2)+1)',
                params: ['y', 'z'],
                one_expected: 20.054910364061293,
                two_expected: 20.054910364061293,
            },
            {
                given: 'cos(x+tan(x+sin(x)))^2',
                params: ['x'],
                one_expected: 0.1168736998021759,
                two_expected: 0.1168736998021759,
            },
            {
                given: '4*(s^2+t^2)*s',
                params: ['s', 't'],
                one_expected: 128.52,
                two_expected: 128.52,
            },
        ];

        for (let i = 0; i < testCases.length; ++i) {
            // When
            const parsed = nerdamer(testCases[i].given);
            const f1 = parsed.buildFunction();
            const f2 = parsed.buildFunction(testCases[i].params);

            // Then
            expect(f1(...values)).toEqual(testCases[i].one_expected);
            expect(f2(...values)).toEqual(testCases[i].two_expected);
        }
    });

    it('should never write argument names into the generated source', () => {
        globalThis.nerdamerBuildSpecPwned = false;
        // Would declare a second parameter with a default value if written into the source
        const inject = 'a,b=(Object.assign(globalThis,{nerdamerBuildSpecPwned:true}))';
        try {
            nerdamer('5').buildFunction([inject])(1);
            expect(globalThis.nerdamerBuildSpecPwned).toBe(false);
        } finally {
            delete globalThis.nerdamerBuildSpecPwned;
        }
    });

    it('should reject argument arrays that are not arrays of distinct strings', () => {
        const expression = nerdamer('x^2');
        expect(() => expression.buildFunction('x')).toThrowError(/must be an array/u);
        expect(() => expression.buildFunction([['x']])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction([{ toString: () => 'x' }])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction([1])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction(['x', 'x'])).toThrowError(/not a valid argument name/u);
    });

    it('should accept variables that are JavaScript keywords', () => {
        expect(nerdamer('2*do+new').buildFunction(['new', 'do'])(1, 3)).toEqual(7);
        expect(nerdamer('2*do+new').buildFunction()(3, 1)).toEqual(7);
        expect(nerdamer('this*x').buildFunction(['this', 'x'])(3, 4)).toEqual(12);
    });

    it('should not let a variable outside the argument array read a JavaScript global', () => {
        globalThis.nerdamerBuildSpecGlobal = 42;
        try {
            expect(() => nerdamer('x+nerdamerBuildSpecGlobal').buildFunction(['x'])).toThrowError(/not in the argument array/u);
            expect(() => nerdamer('sin(y)').buildFunction(['x'])).toThrowError(/not in the argument array/u);
            expect(() => nerdamer('this*x').buildFunction(['x'])).toThrowError(/not in the argument array/u);
        } finally {
            delete globalThis.nerdamerBuildSpecGlobal;
        }
    });

    it('should build with unused arguments and constants', () => {
        expect(nerdamer('x+1').buildFunction(['unused', 'x'])(100, 2)).toEqual(3);
        expect(nerdamer('5').buildFunction(['x'])(1)).toEqual(5); // #546
        expect(nerdamer('pi').buildFunction([])()).toBeCloseTo(Math.PI, 12);
        expect(nerdamer('pi*x+e').buildFunction(['x'])(2)).toBeCloseTo(2 * Math.PI + Math.E, 12);
    });

    it('should compile nested builds that use the outer arguments', () => {
        // The diff(max(...), j) term is built separately and uses z from the outer function
        const ans = nerdamer.solveEquations(['y=x * 2', 'z=y + max (y * 0.1, 23)', 'j=y + max (y * 0.1, 23)', '6694.895373 = j + z + (max(j * 0.280587, z * 0.280587, 176))']);
        expect(ans.toString()).toEqual('j,2935.601831019821,x,1334.3644686453729,y,2668.7289372907458,z,2935.601831019821');
    });
});
