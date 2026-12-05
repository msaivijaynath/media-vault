import axios from 'axios'

const UNPLASH_KEY = import.meta.env.VITE_UNPLASH_KEY
const PIXBAY_KEY = import.meta.env.VITE_PIXBAY_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY


export async function fetchphotos(query,page=1,per_page=20){
    const res = await axios.get("https://api.unsplash.com/search/photos",{
        params:{query,page,per_page},
        headers:{Authorization:`Client-ID ${UNPLASH_KEY}`},
    })

    return res.data
}
export async function fetchvideos(query,page=1,per_page=20){
    const res = await axios.get("https://pixabay.com/api/videos/",{
        params:{key : PIXBAY_KEY,q : query,page,per_page},
        headers:{},
    })

    return res
}