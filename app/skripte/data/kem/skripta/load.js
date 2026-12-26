// Tekst poglavlja učitava se tek pri otvaranju.
const loaders = {
  poglavlje01: () => import('./poglavlje01'),
  poglavlje02: () => import('./poglavlje02'),
  poglavlje03: () => import('./poglavlje03'),
  poglavlje04: () => import('./poglavlje04'),
  poglavlje05: () => import('./poglavlje05'),
  poglavlje06: () => import('./poglavlje06'),
  poglavlje07: () => import('./poglavlje07'),
  poglavlje08: () => import('./poglavlje08'),
  poglavlje09: () => import('./poglavlje09'),
  poglavlje10: () => import('./poglavlje10'),
  poglavlje11: () => import('./poglavlje11'),
  poglavlje12: () => import('./poglavlje12'),
  poglavlje13: () => import('./poglavlje13'),
  poglavlje14: () => import('./poglavlje14'),
  poglavlje15: () => import('./poglavlje15'),
  poglavlje16: () => import('./poglavlje16'),
  poglavlje17: () => import('./poglavlje17'),
  poglavlje18: () => import('./poglavlje18'),
  poglavlje19: () => import('./poglavlje19'),
  poglavlje20: () => import('./poglavlje20'),
}

export async function loadPoglavlje(id) {
  if (!Object.hasOwn(loaders, id)) throw new Error('Nepoznato poglavlje: ' + id)
  return (await loaders[id]()).html
}
