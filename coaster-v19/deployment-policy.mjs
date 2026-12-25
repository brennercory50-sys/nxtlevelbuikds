// Fail closed on non-production branches. Provider and webhook credentials are never used there.
export function deploymentPolicy(env){
  const live=env.RAILWAY_ENVIRONMENT_NAME==='production'&&env.RAILWAY_GIT_BRANCH==='main';
  const cap=(raw,fallback,max)=>{
    if(raw===undefined||raw==='')return fallback;
    const n=Number(raw);
    return Number.isSafeInteger(n)&&n>=0?Math.min(n,max):0;
  };
  return {live,groqKey:live?env.GROQ_API_KEY:undefined,tavilyKey:live?env.TAVILY_API_KEY:undefined,webhook:live?env.LEAD_WEBHOOK_URL:undefined,ga4:live?env.GA4_MEASUREMENT_ID:undefined,maxDaily:live?cap(env.MAX_DAILY_ANALYSES,25,25):0,maxHourly:live?cap(env.MAX_HOURLY_ANALYSES,60,60):60};
}
