const chiave = 'pub_771f6c1aeaab42eebd4a71d5ca1b25b0'
const sito = 'https://newsdata.io/api/1/news'

const categorieing = {
  cronaca:    'crime',
  sport:      'sports',
  tecnologia: 'technology',
  economia:   'business',
  politica:   'politics',
  salute:     'health'
}

function mappaNotizia(n) {
  return {
    id:      n.article_id,
    tit:     n.title,
    desc:    n.description,
    url:     n.link,
    img:     n.image_url,
    origine: n.source_id,
    cate:    n.category?.[0] || '',
    data:    n.pubDate
  }
}

export async function caricaNotizie() {
  try {
    const risposta = await fetch(`${sito}?apikey=${chiave}&language=it`)
    const dati = await risposta.json()
    if (!dati.results) return []
    return dati.results.map(mappaNotizia)
  } catch (e) {
    console.error('Errore:', e)
    return []
  }
}

export async function caricaCategoria(categoria) {
  try {
    const categoriaing = categorieing[categoria] || categoria
    const risposta = await fetch(`${sito}?apikey=${chiave}&language=it&category=${categoriaing}`)
    const dati = await risposta.json()
    if (!dati.results) return []
    return dati.results.map(mappaNotizia)
  } catch (e) {
    console.error('Errore:', e)
    return []
  }
}

export async function cercaNotizie({ parola, cate }) {
  try {
    let dom = `${sito}?apikey=${chiave}&language=it`
    if (parola) dom += `&q=${encodeURIComponent(parola)}`
    if (cate)   dom += `&category=${categorieing[cate] || cate}`
    const risposta = await fetch(dom)
    const dati = await risposta.json()
    if (!dati.results) return []
    return dati.results.map(mappaNotizia)
  } catch (e) {
    console.error('Errore:', e)
    return []
  }
}