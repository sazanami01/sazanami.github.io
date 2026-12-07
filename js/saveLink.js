async function saveLink(shop_id){
    //const URL = "https://script.google.com/macros/s/AKfycbyFkaSPDgF8UlkRtPctZtxcp5nD5Z2PpVojbPZhOBkpy4ZRF4NX6vTeM9nRKXpj2roItw/exec";
    const a ='#'+shop_id+' .fav-button';
    const element = document.querySelector(a);
    const shop_name = element.getAttribute('shop_name');
    const insert = localStorage.getItem('information')
    const log_list = insert.split(",");
    const user_id = log_list[0]
    let isOn = false;
    console.log(user_id,shop_name);
    if (user_id === 'None'){
        alert("この機能はログインしないと使用することはできません。");
    }else{
        element.classList.add('loading');
        try {
        const response = await fetch(URL, { //await :連絡が来るまで待機fetch外部と連絡するための機能
            method: "POST", 
            body: JSON.stringify({
                action: "favorite",
                id: user_id,
                store: shop_name
            })
        });
        
        const result = await response.text();
        console.log(result)
        element.classList.remove('loading'); 
        if(result === 'ON'){
            isOn = true;
            //alert("お気に入りに登録しました！");
            element.classList.add('btn-active');
            localStorage.setItem(shop_id, 1);
        }else if(result === 'OFF'){
            isOn = false;
            //alert("お気に入りを解除しました！");
            element.classList.remove('btn-active'); 
            localStorage.setItem(shop_id, 0);
        }
        }catch (error) {
        console.error("エラーが発生しました:", error);
        alert("送信に失敗しました");
        }    
    }
}

async function sha256(text){
    const uint8  = new TextEncoder().encode(text)
    const digest = await crypto.subtle.digest('SHA-256', uint8)
    return Array.from(new Uint8Array(digest)).map(v => v.toString(16).padStart(2,'0')).join('')
}

window.addEventListener('DOMContentLoaded', () => {
    const shop_id_list = ['ajiman','mendokoro','sukiya','susuranka','november','powercafe','pit_diner','hizirian','allday','mini_november','ice'];
    const insert = localStorage.getItem('information')
    const log_list = insert.split(",");
    const user_id = log_list[0]
    console.log(user_id)
    
    for (const shop_id of shop_id_list){
        const a ='#'+shop_id+' .fav-button';
        const element = document.querySelector(a);
        if (user_id === 'None'){
            element.classList.remove('btn-active');
        }else{
            const toggle = localStorage.getItem(shop_id)
            console.log(shop_id,toggle)
            if (toggle === "1"){
                element.classList.add('btn-active');
            }else{
                ;
                //if (element.classList.contains('btn-active')) {
                //}else{
                //    element.classList.remove('btn-active');
                //}
            }
        }
    }
});