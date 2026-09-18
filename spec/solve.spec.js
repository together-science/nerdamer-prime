/* global expect */

const nerdamer = require('../nerdamer.core.js');
require('../Solve');

// Describe("profiler", () => {
//     it("start", async function() {
//         console.profile();
//     });
// });

describe('Solve', () => {
    it('debug problem of the day', () => {
        // Expect(nerdamer('x^3+x^2-4x-4=y').solveFor('x').toString()).toEqual('');
    });
    it('should solve correctly', () => {
        expect(nerdamer('solve(x=y/3416.3333333333344, y)').toString()).toEqual('[(1073228064103962/314146179365)*x]');
        expect(nerdamer('solve(x, x)').toString()).toEqual('[0]');
        expect(nerdamer('solve(5*y^x=8, x)').toString()).toEqual('[log(8/5)*log(y)^(-1)]');
        expect(nerdamer('solve(x^y+8=a*b, x)').toString()).toEqual('[(-8+a*b)^y^(-1)]');
        expect(nerdamer('solve(x^2, x)').toString()).toEqual('[0]');
        expect(nerdamer('solve(x^3, x)').toString()).toEqual('[0]');
        expect(nerdamer('solve(x+1, x)').toString()).toEqual('[-1]');
        expect(nerdamer('solve(x^2+1, x)').toString()).toEqual('[i,-i]');
        expect(nerdamer('solve(2*x^2+1, x)').toString()).toEqual('[(1/2)*i*sqrt(2),(-1/2)*i*sqrt(2)]');
        expect(nerdamer('solve(3*(x+5)*(x-4), x)').toString()).toEqual('[-5,4]');
        expect(nerdamer('solve(3*(x+a)*(x-b), x)').toString()).toEqual('[-a,b]');
        expect(nerdamer('solve(a*x^2+b, x)').toString()).toEqual('[a^(-1)*i*sqrt(a)*sqrt(b),-a^(-1)*i*sqrt(a)*sqrt(b)]');
        expect(nerdamer('solve(x^2+2*x+1, x)').toString()).toEqual('[-1]');
        expect(nerdamer('solve(-5 sqrt(14)x-14x^2 sqrt(83)-10=0,x)').toString()).toEqual('[(-1/28)*sqrt(-560*sqrt(83)+350)*sqrt(83)^(-1)+(-5/28)*sqrt(14)*sqrt(83)^(-1),(-5/28)*sqrt(14)*sqrt(83)^(-1)+(1/28)*sqrt(-560*sqrt(83)+350)*sqrt(83)^(-1)]');
        expect(nerdamer('solve(-5*sqrt(14)x-14x^2*sqrt(83)-10x=0,x)').toString()).toEqual('[(-5/14)*(2+sqrt(14))*sqrt(83)^(-1),0]');
        expect(nerdamer('solve(8*x^3-26x^2+3x+9,x)').toString()).toEqual('[3/4,-1/2,3]');
        expect(nerdamer('solve(a*x^2+b*x+c, x)').toString()).toEqual('[(1/2)*(-b+sqrt(-4*a*c+b^2))*a^(-1),(1/2)*(-b-sqrt(-4*a*c+b^2))*a^(-1)]');
        expect(nerdamer('solve(sqrt(x^3)+sqrt(x^2)-sqrt(x)=0,x)').toString()).toEqual('[0,9854668106203761/30348392770825801]');
        expect(nerdamer('solve(x^3-10x^2+31x-30,x)').toString()).toEqual('[3,5,2]');
        expect(nerdamer('solve(sqrt(x)+sqrt(2x+1)=5,x)').toString()).toEqual('[4]');
        expect(nerdamer('solve(x=2/(3-x),x)').toString()).toEqual('[1,2]');
        expect(nerdamer('solve(1/x=a,x)').toString()).toEqual('[a^(-1)]');
        expect(nerdamer('solve(sqrt(x^2-1),x)').toString()).toEqual('[1,-1]');
        expect(nerdamer('solve(m*x^9+n,x)').toString()).toEqual(
            '[2*m^(-1/9)*n^(1/9),2*e^((2/9)*i*pi)*m^(-1/9)*n^(1/9),2*e^((4/9)*i*pi)*m^(-1/9)*n^(1/9),2*e^((2/3)*i*pi)*m^(-1/9)*n^(1/9),2*e^((8/9)*i*pi)*m^(-1/9)*n^(1/9),2*e^((10/9)*i*pi)*m^(-1/9)*n^(1/9),2*e^((4/3)*i*pi)*m^(-1/9)*n^(1/9),2*e^((14/9)*i*pi)*m^(-1/9)*n^(1/9),2*e^((16/9)*i*pi)*m^(-1/9)*n^(1/9)]'
        );
        expect(nerdamer('solve(sqrt(97)x^2-sqrt(13)x+sqrt(14)x+sqrt(43)x^2+sqrt(3)*sqrt(101)=0,x)').toString()).toEqual(
            '[(-1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(14)+(1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(-2*sqrt(13)*sqrt(14)-4*sqrt(101)*sqrt(3)*sqrt(43)-4*sqrt(101)*sqrt(3)*sqrt(97)+27)+(1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(13),(-1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(-2*sqrt(13)*sqrt(14)-4*sqrt(101)*sqrt(3)*sqrt(43)-4*sqrt(101)*sqrt(3)*sqrt(97)+27)+(-1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(14)+(1/2)*(sqrt(43)+sqrt(97))^(-1)*sqrt(13)]'
        );
        expect(nerdamer('solve(a*y^2*x^3-1, x)').toString()).toEqual(
            '[((-1/2)*abs(a^(-1)*y^(-2))+(1/2)*a^(-1)*y^(-2))^(1/3)+((1/2)*a^(-1)*y^(-2)+(1/2)*abs(a^(-1)*y^(-2)))^(1/3),(((-1/2)*abs(a^(-1)*y^(-2))+(1/2)*a^(-1)*y^(-2))^(1/3)+((1/2)*a^(-1)*y^(-2)+(1/2)*abs(a^(-1)*y^(-2)))^(1/3))*((1/2)*i*sqrt(3)+1/2),(((-1/2)*abs(a^(-1)*y^(-2))+(1/2)*a^(-1)*y^(-2))^(1/3)+((1/2)*a^(-1)*y^(-2)+(1/2)*abs(a^(-1)*y^(-2)))^(1/3))*((1/2)*i*sqrt(3)+1/2)^2]'
        );
        expect(nerdamer('solve((1/2)*sqrt(-4*x+4*y)-2+y, y)').toString()).toEqual('[(-1/2)*(-5+sqrt(-4*x+9)),(-1/2)*(-5-sqrt(-4*x+9))]');
        expect(nerdamer('solve(log(a*x-c)-b=21, x)').toString()).toEqual('[-(-c-e^(21+b))*a^(-1)]');
        expect(nerdamer('solve(x/(x-a)+4,x)').toString()).toEqual('[(4/5)*a]');
        expect(nerdamer('solve(3*sin(a^2*x-b)-4,x)').toString()).toEqual('[a^(-2)*asin(4/3)]');
        expect(nerdamer('solve(a*log(x^2-4)-4,x)').toString()).toEqual('[(1/2)*sqrt(16+4*e^(4*a^(-1))),(-1/2)*sqrt(16+4*e^(4*a^(-1)))]');
        expect(nerdamer('solve(x/(x^2+2*x+1)+4,x)').toString()).toEqual('[(1/8)*sqrt(17)-9/8,(-1/8)*sqrt(17)-9/8]');
        expect(nerdamer('solve((a*x^2+1),x)').toString()).toEqual('[a^(-1)*sqrt(-a),-a^(-1)*sqrt(-a)]');
        expect(nerdamer('solve(sqrt(x)-2x+x^2,x)').toString()).toEqual('[0,832040/2178309,1]' /* [(-1/2)*sqrt(5)+3/2,0,832040/2178309,1]'*/);
        expect(nerdamer('solve((2x+x^2)^2-x,x)').toString()).toEqual(
            '[0,((-1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)+((1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)-4/3,(((-1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)+((1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)-4/3)*((1/2)*i*sqrt(3)+1/2),(((-1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)+((1/6)*sqrt(3)^(-1)*sqrt(59)+43/54)^(1/3)-4/3)*((1/2)*i*sqrt(3)+1/2)^2]'
        );
        expect(nerdamer('solve((5*x^4-2)/(x+1)/(x^2-1),x)').toString()).toEqual('[72425485/91070226,-72425485/91070226,(316684236/398209345)*i,(-316684236/398209345)*i]');
        expect(nerdamer('solve(0=(x^(2)-2)/(e^(x)-1), x)').toString()).toEqual('[sqrt(2),-sqrt(2)]');
        expect(nerdamer('solve(4/y^2=x^2+1,y)').toString()).toEqual('[(1/2)*(1+x^2)^(-1)*sqrt(16+16*x^2),(-1/2)*(1+x^2)^(-1)*sqrt(16+16*x^2)]');
        expect(nerdamer('solve(1/(x+x^2), x)').toString()).toEqual('[]');
        expect(nerdamer('solve(1/(x+x^2-1), x)').toString()).toEqual('[]');
        expect(nerdamer('solve(-1+11000*(-100*(10+x)^(-1)+20)^(-2)*(10+x)^(-2), x)').toString()).toEqual('[(-1/2)*sqrt(110)-5,(1/2)*sqrt(110)-5]');
        expect(nerdamer('solve(x^3+y^3=3, x)').toString()).toEqual(
            '[((-1/2)*y^3+3/2+abs((-1/2)*y^3+3/2))^(1/3)+((-1/2)*y^3-abs((-1/2)*y^3+3/2)+3/2)^(1/3),(((-1/2)*y^3+3/2+abs((-1/2)*y^3+3/2))^(1/3)+((-1/2)*y^3-abs((-1/2)*y^3+3/2)+3/2)^(1/3))*((1/2)*i*sqrt(3)+1/2),(((-1/2)*y^3+3/2+abs((-1/2)*y^3+3/2))^(1/3)+((-1/2)*y^3-abs((-1/2)*y^3+3/2)+3/2)^(1/3))*((1/2)*i*sqrt(3)+1/2)^2]'
        );
        expect(nerdamer('solve(sqrt(10x+186)=x+9,x)').toString()).toEqual('[7]');
        expect(nerdamer('solve(x^3+8=x^2+6,x)').toString()).toEqual('[-1,1+i,-i+1]');
        expect(nerdamer('solve(x^3-10x^2+31x-30,x)').toString()).toEqual('[3,5,2]');
        expect(nerdamer('solve(8x^3-26x^2+3x+9,x)').toString()).toEqual('[3/4,-1/2,3]');
        expect(nerdamer('solve(x^3-1/2x^2-13/2x-3,x)').toString()).toEqual('[-2,3,-1/2]');
        expect(nerdamer('solve(x^3+2x^2+3x-4=0,x)').evaluate().text()).toEqual('[66362151/85513229,(9218173878809949/13715988601033358)*i+66362151/171026458,(5392046277848481/8022982236560057)*i-369886829845426470912/953260758068436223625]');
        expect(nerdamer('solve(x*log(x),x)').toString()).toEqual('[1]');
        expect(nerdamer('solve((9x+x^2)^3+10800x+40x^4+4440x^2+720x^3+20(9*x+x^2)^2+8000,x) ').toString()).toEqual('[-4,-5]');
        expect(nerdamer('solve((x^3-4)/(x^3+7x-11),x)').evaluate().text()).toEqual('[123554237/77834292,(17162560630828463/12484317038729784)*i+123554237/155668584,(10039007984057947/7302532595409636)*i-17388712991038935924736/21908405527990418074125]');
        expect(nerdamer('solve((93222358/131836323)*(-2*y+549964829/38888386)=10, y)').toString()).toEqual('[1/3625267041734188]');
        expect(nerdamer('solve(sqrt(x)+sqrt(2x+1)=5,x) ').toString()).toEqual('[4]');
        expect(nerdamer('solve(sqrt(x)-1,x) ').toString()).toEqual('[1]');
        expect(nerdamer('solve(sqrt(x)+1,x)').toString()).toEqual('[]');
        expect(nerdamer('solve((x-1)*(x+1)*x=3x,x)').toString()).toEqual('[0,2,-2]');
        expect(nerdamer('solve(sqrt(x^2+1),x)').toString()).toEqual('[i,-i]');
        expect(nerdamer('solve(sqrt(x^2-1),x)').toString()).toEqual('[1,-1]');
        expect(nerdamer('solve(((x+1)*((x+1)+1))/2=n,x)').toString()).toEqual('[(1/2)*(-3+sqrt(1+8*n)),(1/2)*(-3-sqrt(1+8*n))]');
        expect(nerdamer('solve(sqrt(10x+186)=x+9,x)').toString()).toEqual('[7]');
        expect(nerdamer('solve(x^3+8=x^2+6,x)').toString()).toEqual('[-1,1+i,-i+1]');
        expect(nerdamer('solve(x^2=x^-2,x)').toString()).toEqual('[1,-1,i,-i]');
        expect(nerdamer('solve((x+1)(x+1)x=3x,x)').toString()).toEqual('[0,-1+sqrt(3),-1-sqrt(3)]');
        expect(nerdamer('solve(log(y) = -t, y)').toString()).toEqual('[e^(-t)]');
        expect(nerdamer('solve(y=exp(4x),x)').toString()).toEqual('[(1/4)*log(y)]');
        expect(nerdamer('solve(s=exp(m/2), m)').toString()).toEqual('[2*log(s)]');
        expect(nerdamer('solve(x=2^x/4,x)').toString()).toEqual('[169762849/547786549,4]');
        expect(nerdamer('solve(x*y+y=0,x)').toString()).toEqual('[-1]');
        expect(nerdamer('(y+((x)^(2)))=9').solveFor('x').toString()).toEqual('sqrt(-y+9),-sqrt(-y+9)');
        expect(nerdamer('solve(c*((((((4*x)+1))*d))/(5))*f=((a)/(b)), x)').toString()).toEqual('[(-1/4)*(-5*a+b*c*d*f)*(b*c*d*f)^(-1)]');
        expect(nerdamer('c*((((((4*x)+1))*d))/(5))*f=((a)/(b))').solveFor('x').toString()).toEqual('(1/4)*(-b*c*d*f+5*a)*(b*c*d*f)^(-1)');
        expect(nerdamer('solve(1000+200*x=100*2^(x/2), x)').toString()).toEqual('[-89048725/18140732,145224097/14865809]');
        expect(nerdamer('solve(x=100*2^((1/400)*(-1000+x)), x)').toString()).toEqual('[332944835/18248037,5890028082/1994051]');
        expect(nerdamer('solve(10000000=10^(x+1), x)').toString()).toEqual('[6]');
        expect(nerdamer('solve(m=(34141034228515471851/614756350000000000000000000)*(3631430813109509/100837351+51955423*log(5+m)), m)').toString()).toEqual('[-89048725/18140732,145224097/14865809]');
        expect(nerdamer('(5-3y)/(5+y)=(1-9y)/(3y-7)').solveFor('y').toString()).toEqual('1/2');
        // Np issue #26
        // expect(nerdamer("solve(h=1/2*(9.81)*m*s^(-2)*t^2, t)").evaluate().text()).toEqual("[0.4515236409857309*s*sqrt(h)*sqrt(m)^(-1),-0.4515236409857309*s*sqrt(h)*sqrt(m)^(-1)]");
        // like:
        expect(nerdamer('solve(h=1/2*(9.81)*t^2, t)').evaluate().text()).toEqual('[(-35364869/78323405)*sqrt(h),(35364869/78323405)*sqrt(h)]');
        expect(nerdamer('h=(981/200)*m*s^(-2)*t^2').solveFor('t').toString()).toEqual('(-10/327)*abs(s)*m^(-1)*sqrt(218)*sqrt(h)*sqrt(m),(10/327)*abs(s)*m^(-1)*sqrt(218)*sqrt(h)*sqrt(m)');
    });

    it('should solve system of equations correctly', () => {
        expect(nerdamer.solveEquations(['x+y=1', '2*x=6', '4*z+y=6']).toString()).toEqual('x,3,y,-2,z,2');
        expect(nerdamer.solveEquations(['x+y=a', 'x-y=b', 'z+y=c'], ['x', 'y', 'z']).toString()).toEqual('x,0.5*a+0.5*b,y,-0.5*b+0.5*a,z,-0.5*a+0.5*b+c');
        expect(nerdamer.solveEquations(['x-2*y=-3', 'x+y-z+2*d=8', '5*d-1=19', 'z+d=7']).toString()).toEqual('d,4,x,1,y,2,z,3');
        expect(nerdamer.solveEquations('x^2+4=x-y').toString()).toEqual('(1/2)*(1+sqrt(-15-4*y)),(1/2)*(-sqrt(-15-4*y)+1)');
        expect(nerdamer.solveEquations(['x+y=3', 'y^3-x=7']).toString()).toEqual('x,1,y,2');
        expect(nerdamer.solveEquations(['x^2+y=3', 'x+y+z=6', 'z^2-y=7']).toString()).toEqual('x,1,y,2,z,3');
        expect(nerdamer.solveEquations(['x*y-cos(z)=-3', '3*z^3-y^2+1=12', '3*sin(x)*cos(y)-x^3=-4']).toString()).toEqual('x,1.10523895006979,y,-2.98980336936266,z,1.88015428627437');
        expect(nerdamer.solveEquations(['x=i', 'x+y=3']).toString()).toEqual('x,i,y,-i+3');
        expect(nerdamer.solveEquations(['x/(45909438.9 + 0 + x)=0', '45909438.9+0+x=45909438.9']).toString()).toEqual('x,0');
        expect(nerdamer.solveEquations(['a=1']).toString()).toEqual('a,1');
        expect(nerdamer.solveEquations(['x=5', '0.6=1-(x/(10+y))']).toString()).toEqual('x,5,y,2.5');
        // Np issue #13
        expect(nerdamer.solveEquations(['0=a*c', '0=b'], ['a', 'b']).toString()).toEqual('a,0,b,0');
    });

    // Issue #130: a redundant equation's trivial "0 = 0" consistency check
    // was clobbering the real solution found from the first equation.
    it('should not let redundant equations clobber the solution of a single-variable system', () => {
        expect(nerdamer.solveEquations(['x-2=0', 'x-2=0']).toString()).toEqual('x,2');
        expect(nerdamer.solveEquations(['x-2=0', '2*x-4=0']).toString()).toEqual('x,2');
        expect(nerdamer.solveEquations(['x-5=0', 'x-5=0', 'x-5=0']).toString()).toEqual('x,5');
        // An inconsistent redundant system still reports no solution
        expect(nerdamer.solveEquations(['x-2=0', 'x-3=0']).toString()).toEqual('');
    });
    // #55: nerdamer.solveEquation quits working
    it('should handle text("fractions") without later impact', () => {
        expect(nerdamer.solveEquations('x+1=2', 'x').toString()).toEqual('1');
        expect(nerdamer('x=1').text('fractions')).toEqual('x=1');
        expect(nerdamer.solveEquations('x+1=2', 'x').toString()).toEqual('1');
    });
    it('should parse equations correctly', () => {
        expect(nerdamer('-(a+1)=(a+3)^2').toString()).toEqual('-1-a=(3+a)^2');
    });
    // NOTE: contains duplicates
    it('should solve functions with factorials', () => {
        // Bug: And I don't believe the expected solution is correct, see Wolfram Alpha
        // expect(nerdamer('solve(x!-x^2,x)').text('decimals', 20)).toEqual('[-2.200391782610595,-4.010232827899529,-2.938361683501947,1,1.000000000000001,3.562382285390900,3.562382285390896,0.9999999999999910,1.000000000000000]');
    });
    it('should solve for variables other than x', () => {
        expect(nerdamer('solve(2*a^(2)+4*a*6=128, a)').toString()).toEqual('[4,-16]');
    });
    it('should solve nonlinear system of equations with multiple parameter functions', () => {
        const ans = nerdamer.solveEquations([`y=x * 2`, `z=y + max (y * 0.1, 23)`, `j=y + max (y * 0.1, 23)`, `6694.895373 = j + z + (max(j * 0.280587, z * 0.280587, 176))`]);
        expect(ans.toString()).toEqual('j,2935.601831019821,x,1334.3644686453729,y,2668.7289372907458,z,2935.601831019821');
    });

    it('should solve factors', () => {
        expect(nerdamer('solve((x-1)*(-a*c-a*x+c*x+x^2),x)').text()).toEqual('[1,a,-c]');
    });

    it('should solve circle equations', () => {
        const eq1 = 'x^2+y^2=1';
        const eq2 = 'x+y=1';
        const sol = nerdamer.solveEquations([eq1, eq2]);
        expect(sol.toString()).toEqual('x,1,0,y,0,1');
    });
    it('regression tests', () => {
        expect(nerdamer('solve(a^2-a-1=0,a)').toString()).toEqual('[(1/2)*sqrt(5)+1/2,(-1/2)*sqrt(5)+1/2]');
        // Issue #26
        expect(nerdamer('solve(h=(981/200)*baseunit_m*baseunit_s^(-2)*t^2, t)').text()).toEqual('[(-10/327)*baseunit_m^(-1)*baseunit_s*sqrt(218)*sqrt(baseunit_m)*sqrt(h),(10/327)*baseunit_m^(-1)*baseunit_s*sqrt(218)*sqrt(baseunit_m)*sqrt(h)]');
        expect(nerdamer('solve(abs(a-b)=0, a)').toString()).toEqual('[b]');
        expect(nerdamer('solve(abs(a-b)=5, a)').toString()).toEqual('[-5+b,-(-5-b)]');
        // Issue #43
        expect(nerdamer('solve(x-6/x - 1 = 0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve(x^2-x-6=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^2=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^x=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^(x-4)=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^(x+4)=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^(x^2)=0,x)').toString()).toEqual('[-2,3]');
        expect(nerdamer('solve((x^2-x-6)*e^(x^2)=0,x)').toString()).toEqual('[-2,3]');
        // API version
        expect(nerdamer.solve('x-6/x - 1 = 0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6=0)', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^2=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^x=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^(x-4)=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^(x+4)=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^(x^2)=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer.solve('(x^2-x-6)*e^(x^2)=0', 'x').toString()).toEqual('[-2,3]');
        expect(nerdamer('y=-y+2+8*a').solveFor('y').toString()).toEqual('1+4*a');

        // Issue 52
        expect(nerdamer.solveEquations(['x*(b+1)+y=1', 'x+y=6'], ['x', 'y']).toString()).toEqual('x,((-(1+b)^(-1)+1)^(-1)*(1+b)^(-1)+1)*(1+b)^(-1)-6*(-(1+b)^(-1)+1)^(-1)*(1+b)^(-1),y,-(-(1+b)^(-1)+1)^(-1)*(1+b)^(-1)+6*(-(1+b)^(-1)+1)^(-1)');

        // Issue #54
        expect(
            nerdamer('x=y')
                .solveFor('x')
                .map(s => s.text())
                .join(',')
        ).toEqual('y');
    });

    describe('Known issues (solve)', () => {
        /*
         * Problem: Solver returns rational approximation instead of exact symbolic answer.
         *
         * The equation sqrt(x) - 2x + x^2 = 0 has exact solutions:
         *   Let u = sqrt(x), so x = u^2
         *   Then: u - 2u^2 + u^4 = 0
         *   u(1 - 2u + u^3) = 0
         *   u(u - 1)(u^2 + u - 1) = 0
         *
         *   Solutions for u: 0, 1, (-1 + sqrt(5))/2
         *   Solutions for x: 0, 1, (3 - sqrt(5))/2 = (-1/2)*sqrt(5) + 3/2
         *
         * Current behavior:
         *   Returns [0, 832040/2178309, 1]
         *   Note: 832040/2178309 is a Fibonacci-based rational approximation!
         *   (832040 = F(30), 2178309 = F(32), their ratio approximates 1/phi^2)
         *
         * The solver falls back to numeric root-finding (proots) which uses
         * Newton's method, producing a rational approximation instead of the
         * exact symbolic answer (3-sqrt(5))/2.
         *
         * Expected: All three solutions in symbolic form.
         */
        xit('should return exact symbolic solutions for sqrt(x)-2x+x^2', () => {
            expect(nerdamer('solve(sqrt(x)-2x+x^2,x)').toString()).toEqual('[(-1/2)*sqrt(5)+3/2,0,832040/2178309,1]');
        });

        /*
         * GitHub Issue: together-science/nerdamer-prime#58
         * Title: "Solving quadratic equation times out"
         * Opened: May 24, 2024 by gunnarmein-ts
         * Labels: investigation
         *
         * Problem: Solving a simple quadratic equation with large coefficients
         * causes a timeout with the default timeout setting. The solver attempts
         * factoring instead of using the quadratic formula directly.
         *
         * The equation: 0 = (365152319648560825/8)*s*t + (981/200)*t^2
         * This is a simple quadratic in t: t * ((365152319648560825/8)*s + (981/200)*t) = 0
         * Solutions should be: t = 0 or t = -(365152319648560825/8)*s / (981/200)
         *
         * Performance comparison:
         *   - With simple coefficients (5*s*t + 3*t^2): ~20ms
         *   - With large coefficient: ~3000ms (and throws timeout with default 1500ms limit)
         *
         * With increased TIMEOUT (20000ms), it does complete and returns:
         *   [(100/981)*((-365152319648560825/8)*s+(182576159824280415/4)*abs(s)),
         *    (100/981)*((-182576159824280415/4)*abs(s)+(-365152319648560825/8)*s)]
         *
         * The issue is that the solver tries to factor the polynomial with the
         * large integer coefficient, which is ~150x slower than simple coefficients.
         * A simple quadratic should use the quadratic formula directly.
         */
        xit('should solve quadratic with large coefficients quickly (issue #58)', () => {
            // This should complete in <100ms like simple quadratics, not ~3000ms
            const start = Date.now();
            const result = nerdamer('solve(0=(365152319648560825/8)*s*t+(981/200)*t^2,t)').toString();
            const elapsed = Date.now() - start;
            expect(elapsed).toBeLessThan(500); // Should be fast like simple quadratics
            expect(result).toContain('0'); // T=0 is one solution
        });
    });
});

// Describe("profiler", () => {
//     it("stop", async function() {
//         console.profileEnd();
//     });
// });
