export type Brand = {
  name: string
  logo: string
  width: number
  height: number
}

const img = (file: string) => `/images/${file}`

export const brands: readonly Brand[] = [
  { name: 'Seven sky villas', logo: img('brands/imgi_47_bd79a.svg'), width: 200, height: 200 },
  { name: 'Homi', logo: img('brands/imgi_48_beae6.svg'), width: 200, height: 200 },
  { name: 'BazaNova real estate', logo: img('brands/imgi_49_fc7e2.svg'), width: 200, height: 178 },
  { name: 'Orzu grand', logo: img('brands/brand-orzu-grand.svg'), width: 200, height: 186 },
  { name: 'Rocket Work', logo: img('brands/imgi_55_0499a.svg'), width: 200, height: 200 },
  { name: 'Cosmos', logo: img('brands/imgi_56_ffa09.svg'), width: 151, height: 200 },
  { name: 'Astra lite group', logo: img('brands/imgi_57_b1fa9.svg'), width: 200, height: 200 },
  { name: 'FindWork', logo: img('brands/imgi_58_f6bbe.svg'), width: 200, height: 122 },
  { name: 'One april', logo: img('brands/imgi_59_c582a.svg'), width: 200, height: 200 },
  { name: 'Nevidimka', logo: img('brands/imgi_60_e31d8.svg'), width: 200, height: 200 },
]
