// Extracts the pure engine from ../index.html and tests it. Run: node tests/test.js
const fs=require('fs'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const match=html.match(/\/\/PURE_START([\s\S]*?)\/\/PURE_END/);
assert(match,'PURE markers not found in index.html');
const api=(function(){return eval(match[1]+'\n;({'+'scoreRole,recommendation,monthlyCostAt,totalCost,runwayMonths,runwayAfter,runwayImpact,validateRole,sortRoles,costByDept'+'})'.replace(/'/g,''))})();
const {scoreRole,recommendation,monthlyCostAt,totalCost,runwayMonths,runwayAfter,runwayImpact,validateRole,sortRoles,costByDept}=api;
let n=0; const ok=(c,msg)=>{assert(c,msg);n++};
ok(scoreRole({impact:10,urgency:10,leverage:10,scarcity:10})===100,'max score 100')
ok(scoreRole({impact:0,urgency:0,leverage:0,scarcity:0})===0,'min score 0')
ok(scoreRole({impact:8,urgency:8,leverage:8,scarcity:8})===80,'uniform 8s = 80')
ok(recommendation(80)==='Hire now'&&recommendation(60)==='Hire soon','verdict bands high')
ok(recommendation(45)==='Contractor first'&&recommendation(10)==='Defer / skip','verdict bands low')
const roles=[{title:'A',monthlyCost:10000,startMonth:1},{title:'B',monthlyCost:5000,startMonth:4}];
ok(monthlyCostAt(roles,1)===10000&&monthlyCostAt(roles,4)===15000,'monthly cost steps up at start month')
ok(totalCost(roles,12)===10000*12+5000*9,'12-month total respects start months')
ok(runwayMonths(600000,50000)===12,'runway = cash / burn')
ok(runwayMonths(100000,0)===Infinity,'zero burn = infinite runway')
ok(Math.abs(runwayAfter(120000,10000,[{monthlyCost:10000,startMonth:1}])-6)<1e-9,'runway halves when burn doubles')
const ri=runwayImpact(600000,50000,roles);ok(ri.before===12&&ri.after<12&&ri.lost>0,'hires cost runway')
ok(validateRole({title:'X',monthlyCost:1,startMonth:1,impact:5,urgency:5,leverage:5,scarcity:5}).length===0,'valid role passes')
ok(validateRole({title:'',monthlyCost:0,startMonth:99,impact:99,urgency:5,leverage:5,scarcity:5}).length>=4,'invalid role flagged')
ok(sortRoles([{title:'lo',impact:1,urgency:1,leverage:1,scarcity:1,startMonth:1},{title:'hi',impact:9,urgency:9,leverage:9,scarcity:9,startMonth:2}])[0].title==='hi','sort by score desc')
ok(costByDept([{dept:'Eng',monthlyCost:10},{dept:'Eng',monthlyCost:5},{dept:'Sales',monthlyCost:3}]).Eng===15,'dept totals')
console.log(`✓ ${n} assertions passed for hiring-plan-steroid`);
