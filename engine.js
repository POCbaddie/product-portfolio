/* Standalone portfolio logic. All fixtures are fictional, no network access. */
(function(root) {
  const sales = [
    {id:"EB-101",market:"eBay",sku:"BAG-01",gross:12500,fees:1725,shipping:900,payout:9875},
    {id:"PM-202",market:"Poshmark",sku:"BAG-01",gross:11000,fees:2200,shipping:0,payout:8800},
    {id:"DP-303",market:"Depop",sku:"BAG-02",gross:8000,fees:640,shipping:650,payout:6600},
    {id:"EB-104",market:"eBay",sku:"BAG-03",gross:6000,fees:900,shipping:500,payout:4600},
    {id:"PM-205",market:"Poshmark",sku:"BAG-02",gross:9000,fees:1800,shipping:0,payout:null}
  ];
  const stock = {"BAG-01":1,"BAG-02":2,"BAG-03":1};
  function reconcile(orders, inventory) {
    let sold = {}, seen = new Set(), duplicates = [], rows=[];
    for(const o of orders) {
      const key=o.market+":"+o.id;
      if(seen.has(key)){duplicates.push(key);continue;}
      seen.add(key);
      sold[o.sku]=(sold[o.sku]||0)+1;
      const expected=o.gross-o.fees-o.shipping;
      const delta=o.payout===null?null:o.payout-expected;
      rows.push({...o,expected,delta,status:delta===null?"Pending payout":delta===0?"Matched":"Discrepancy"});
    }
    const conflicts=Object.entries(sold).filter(([sku,n])=>n>(inventory[sku]||0)).map(([sku,n])=>({sku,sold:n,available:inventory[sku]||0}));
    return {rows,duplicates,conflicts,gross:rows.reduce((s,r)=>s+r.gross,0),expected:rows.reduce((s,r)=>s+r.expected,0),received:rows.reduce((s,r)=>s+(r.payout??0),0),outstanding:rows.reduce((s,r)=>s+(r.delta===null?r.expected:Math.max(0,-r.delta)),0)};
  }
  const opportunities=[
    {id:"A",company:"Juniper Labs",title:"GM, New Ventures",skills:["strategy","product","partnerships","commercialization"],evidence:"Confirmed vacancy",source:"Fictional direct-employer ATS record",date:"Demo day 1"},
    {id:"B",company:"Northstar Commerce",title:"Head of Commercial Strategy",skills:["strategy","gtm","commercialization","partnerships"],evidence:"Unverified listing",source:"Fictional aggregator record",date:"Demo day 1"},
    {id:"C",company:"Marigold AI",title:"Potential consumer product lead",skills:["strategy","product","gtm"],evidence:"Inferred opportunity",source:"Fictional funding and product-expansion signal",date:"Demo day 2"},
    {id:"D",company:"Pioneer Cloud",title:"Director, Enterprise Sales",skills:["quota sales","gtm"],evidence:"Confirmed vacancy",source:"Fictional direct-employer ATS record",date:"Demo day 3"}
  ];
  function rank(capabilities, records=opportunities) {
    const profile=new Set(capabilities);
    return records.map(o=>{
      const matches=o.skills.filter(s=>profile.has(s));
      return {...o,matches,fit:Math.round(100*matches.length/o.skills.length),action:o.evidence==="Confirmed vacancy"?"Review role":o.evidence==="Unverified listing"?"Verify employer source":"Research business need"};
    }).sort((a,b)=>b.fit-a.fit || a.id.localeCompare(b.id));
  }
  const agencyOpportunities=[
    {id:"AG-A",company:"Cedar & Coast",title:"New market launch",skills:["brand strategy","creative","experiential"],evidence:"Verified business trigger",source:"Fictional company expansion announcement",signal:"The brand announced its entry into a new metropolitan market.",pitch:"Explore a locally relevant launch experience and community partnerships.",target:"Head of Marketing",path:"Illustrative route: former client → brand marketing lead."},
    {id:"AG-B",company:"Orbit House",title:"Experiential campaign brief",skills:["experiential","creative","partnerships"],evidence:"Confirmed brief",source:"Fictional brand-issued request for proposals",signal:"A brand-issued brief calls for an in-person product experience.",pitch:"Develop a participation-led product experience and partner activation.",target:"Brand Experience Director",path:"Illustrative route: shared production partner → brand experience team."},
    {id:"AG-C",company:"Vela Collective",title:"Reported funding round",skills:["brand strategy","PR","creative"],evidence:"Unverified signal",source:"Fictional unconfirmed industry report",signal:"A trade publication reports a possible funding round; no primary announcement is recorded.",pitch:"If the report is confirmed, explore an earned-media and brand narrative opportunity.",target:"Communications Lead",path:"No introduction recorded."},
    {id:"AG-D",company:"Aster Works",title:"Leadership and positioning change",skills:["brand strategy","PR","partnerships"],evidence:"Verified business trigger",source:"Fictional company leadership announcement",signal:"A new commercial leader has been appointed.",pitch:"Research whether the leadership change creates a need for refreshed positioning or partnerships.",target:"Chief Marketing Officer",path:"No introduction recorded."}
  ];
  function rankAgency(capabilities,records=agencyOpportunities){
    return rank(capabilities,records).map(o=>({...o,action:o.fit===0?"No capability match":o.evidence==="Confirmed brief"?"Review brief and qualification criteria":o.evidence==="Verified business trigger"?"Research buying need before outreach":"Verify primary source before pitching"}));
  }
  const interventions={
    unclear:["Write one sentence defining the desired outcome.","Choose a single visible deliverable."],
    large:["Set a five-minute timer and complete only the first step.","Make the first action take under two minutes."],
    distracted:["Close unrelated tabs and open only the material needed.","Change to a quieter environment or mute one distraction."],
    lowenergy:["Choose the lowest-effort useful version of the task.","Set a smaller goal, then decide whether to continue."]
  };
  function nextIntervention(friction,attempt=0){const list=interventions[friction]||interventions.unclear;return list[Math.min(attempt,list.length-1)];}
  function feedback(friction,attempt,outcome){
    return outcome==="started"?{message:"Started. Keep the next step small.",next:null}:outcome==="done"?{message:"Completed. Record what helped and reuse it next time.",next:null}:{message:"That approach didn't work. Try a different intervention.",next:nextIntervention(friction,attempt+1)};
  }
  function assess({hours,readiness,impact,sensitive,workflow}){
    const value=Math.min(100,Math.round(hours*4+impact*13));
    const ready=Math.max(0,Math.round(readiness*25-(sensitive?25:0)));
    const controls=sensitive?"Define data access, redaction and human review first.":readiness<3?"Document the process and identify an owner first.":"Agree baseline, acceptance criteria and escalation rules.";
    const action=value>=65&&ready>=50?"Run a supervised pilot":value>=65?"Prepare the workflow first": "Validate demand before automating";
    return {value,ready,action,controls,pilot:"Start with "+workflow+", retain a human approval step and track time saved.",low:Math.round(hours*.2*10)/10,high:Math.round(hours*.4*10)/10};
  }
  const api={sales,stock,reconcile,opportunities,rank,agencyOpportunities,rankAgency,nextIntervention,feedback,assess};
  if(typeof module!=="undefined")module.exports=api;else root.Portfolio=api;
})(typeof globalThis!=="undefined"?globalThis:this);
