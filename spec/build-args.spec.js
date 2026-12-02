/* global expect */

const nerdamer = require('../nerdamer.core.js');
require('../Calculus.js');
require('../Solve.js');

describe('build argument checks', () => {
    it('should reject argument names that are not valid variable names', () => {
        const expression = nerdamer('x^2');
        for (const bad of ['a=1', 'x)', 'x,y', '1x', 'x y', '']) {
            expect(() => expression.buildFunction([bad])).toThrowError(/not a valid argument name/u);
        }
    });

    it('should reject arguments that are not strings', () => {
        const expression = nerdamer('x^2');
        expect(() => expression.buildFunction([['x']])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction([{ toString: () => 'x' }])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction([1])).toThrowError(/not a valid argument name/u);
        expect(() => expression.buildFunction('x')).toThrowError(/must be an array/u);
    });

    it('should reject JavaScript reserved words as argument names', () => {
        expect(() => nerdamer('x').buildFunction(['new'])).toThrowError(/not a valid argument name/u);
    });

    it('should not let a variable outside the argument array read a JavaScript global', () => {
        globalThis.nerdamerBuildSpecGlobal = 42;
        try {
            expect(() => nerdamer('x+nerdamerBuildSpecGlobal').buildFunction(['x'])).toThrowError(
                /not in the argument array/u
            );
            expect(() => nerdamer('sin(y)').buildFunction(['x'])).toThrowError(/not in the argument array/u);
        } finally {
            delete globalThis.nerdamerBuildSpecGlobal;
        }
    });

    it('should still build with valid arguments', () => {
        expect(nerdamer('x^2+y').buildFunction(['y', 'x'])(1, 3)).toEqual(10);
        expect(nerdamer('x*y').buildFunction()(2, 3)).toEqual(6);
        expect(nerdamer('5').buildFunction(['x'])(1)).toEqual(5); // #546
        expect(nerdamer('pi').buildFunction([])()).toBeCloseTo(Math.PI, 12);
    });

    it('should still compile nested builds that use the outer arguments', () => {
        // diff(max(...), j) stays unevaluated; its build is pasted into the outer function and uses z.
        const ans = nerdamer.solveEquations([
            'y=x * 2',
            'z=y + max (y * 0.1, 23)',
            'j=y + max (y * 0.1, 23)',
            '6694.895373 = j + z + (max(j * 0.280587, z * 0.280587, 176))',
        ]);
        expect(ans.toString()).toEqual('j,2935.601831019821,x,1334.3644686453729,y,2668.7289372907458,z,2935.601831019821');
    });
});
