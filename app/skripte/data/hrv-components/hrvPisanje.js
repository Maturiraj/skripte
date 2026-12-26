// Dijeljeni dio ugrađenih skripti za pisanje. Ograničenja određuje /api/ai.
export const feedbackScript = String.raw`
async function procijeniPisanje(systemPrompt, input){
    const messages = [];
    for(let i=0; i<input.length; i+=4000){
      const content=input.slice(i,i+4000);
      if(content.trim()) messages.push({role:'user', content});
    }
    if(!messages.length || messages.length > 20 || systemPrompt.length > 8000){
      throw new Error('Provjeri duljinu teksta prije slanja.');
    }
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({mode: 'profesor', system: systemPrompt, messages})
    });
    if(!response.ok){
      const error = await response.json().catch(() => null);
      throw new Error(error?.error || 'AI povratna informacija trenutačno nije dostupna.');
    }
    const rawText = (await response.text()).split(/\n/).flatMap(line => {
      if(!line.startsWith('data: ')) return [];
      const event = JSON.parse(line.slice(6));
      return event.type === 'content_block_delta' ? [event.delta?.text || ''] : [];
    }).join('').trim();

    return rawText;
}
`
