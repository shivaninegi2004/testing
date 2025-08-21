export const textClippper = (text, length) => {
    let txt = (text).toString()
    let textLength = parseInt(length)
    if(txt.length > textLength){
        return txt.substring(0, textLength)
    } else {
        return txt
    }
}