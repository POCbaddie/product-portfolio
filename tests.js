const {test}=require("node:test");
const assert=require("node:assert/strict");
const p=require("./engine");
test("reconciles sales, fees, cash and pending payouts in integer cents",()=>{
  const r=p.reconcile(p.sales,p.stock);
  assert.equal(r.gross,46500);
  assert.equal(r.expected,37185);
  assert.equal(r.received,29875);
  assert.equal(r.outstanding,7310);
  assert.equal(r.rows.filter(x=>x.status==="Discrepancy").length,1);
  assert.equal(r.rows.filter(x=>x.status==="Pending payout").length,1);
  assert.deepEqual(r.conflicts,[{sku:"BAG-01",sold:2,available:1}]);
});
test("deduplicates marketplace order IDs and recalculates corrected stock",()=>{
  const r=p.reconcile([...p.sales,p.sales[0]],{...p.stock,"BAG-01":2});
  assert.equal(r.rows.length,5);assert.equal(r.duplicates.length,1);assert.equal(r.conflicts.length,0);
});
test("matching does not conflate fit with evidence",()=>{
  const results=p.rank(["product","strategy","gtm"]);
  assert.equal(results[0].id,"C");assert.equal(results[0].fit,100);assert.equal(results[0].evidence,"Inferred opportunity");
  assert.equal(results[0].action,"Research business need");
});
test("failed activation changes next intervention",()=>{
  assert.notEqual(p.nextIntervention("large"),p.feedback("large",0,"blocked").next);
  assert.equal(p.feedback("large",0,"done").next,null);
});
test("assessment adds privacy and process readiness gates",()=>{
  const r=p.assess({hours:20,impact:4,readiness:2,sensitive:true,workflow:"reporting"});
  assert.equal(r.action,"Prepare the workflow first");assert.equal(r.ready,25);assert.equal(r.low,4);assert.equal(r.high,8);
});
test("agency matching ranks by capabilities without fabricating buying intent",()=>{
  const rows=p.rankAgency(["brand strategy","creative","PR"]);
  assert.equal(rows[0].id,"AG-C");
  assert.equal(rows[0].fit,100);
  assert.equal(rows[0].evidence,"Unverified signal");
  assert.equal(rows[0].action,"Verify primary source before pitching");
  const brief=p.rankAgency(["experiential","creative","partnerships"])[0];
  assert.equal(brief.id,"AG-B");
  assert.equal(brief.action,"Review brief and qualification criteria");
  const trigger=rows.find(x=>x.id==="AG-A");
  assert.equal(trigger.action,"Research buying need before outreach");
  assert.equal(trigger.target,"Head of Marketing");
  assert.ok(p.rankAgency([]).every(x=>x.fit===0&&x.action==="No capability match"));
});
