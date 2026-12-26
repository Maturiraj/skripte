import re,glob,collections,subprocess,sys
g=collections.defaultdict(set)
for f in sorted(glob.glob('poglavlje??.jsx')+glob.glob('shared-*.js')):
    for l in open(f,encoding='utf8'):
        if re.search(r'[pP]aywall|pro-gate|IsPaid|FREE_LIMIT|tab-lock|data-tier|mt-tier|MT\.Tier|applyTier|detectTier|9[.,]99|besplatno 7|[tT]rial|\d/dan\b|/pricing|/cijene|reveal-lock|GateParity|DrillGate|TierGate|GateState|__mtPlan|Standard plan|STANDARD<|\bPRO\b|Pro plan|TIER|FREE|\bfree\b|ws-tier|aiGetTodayUsage|aiIncrementUsage|TIER_LIMITS|usage\.count|upgradeHint|AI_DAILY|aiToggle|aiIsPro',l): g[re.sub(r'\s+',' ',l).strip()[:150]].add(f[9:11])
for k,v in sorted(g.items(),key=lambda x:(-len(x[1]),min(x[1]))): print(len(v),','.join(sorted(v)) if len(v)<5 else '',k)
