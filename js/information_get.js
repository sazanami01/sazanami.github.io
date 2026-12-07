async function getInformation(){
    //const URL = "https://script.google.com/macros/s/AKfycbyFkaSPDgF8UlkRtPctZtxcp5nD5Z2PpVojbPZhOBkpy4ZRF4NX6vTeM9nRKXpj2roItw/exec";
    const insert = localStorage.getItem('information')
    const log_list = insert.split(",");
    const user_id = log_list[1]
    console.log(user_id);
    if (user_id === 'None'){
        alert("この機能はログインしないと使用することはできません。");
    }else{
        try {
        const response = await fetch(URL, {
            method: "POST", 
            body: JSON.stringify({
                action: "getFavorite",
                name: user_id
            })
        });
        const shop_list = ['ajiman','mendokoro','sukiya','susuranka','november','powercafe','pit_diner','None','hizirian','allday','None','None','None','mini_november','None','ice'];
        const result = await response.text();
        console.log(result)
        const shop_id_list = result.split(",");
        shop_id_list[0] = shop_id_list[0].replace("[","");
        shop_id_list[15] = shop_id_list[15].replace("]","");
        console.log(shop_id_list)
        for(let i = 0;i < shop_list.length;i++){
            console.log(shop_list[i])
            if(shop_list[i] === 'None'){
                ;
            }else{
                let link = '#'+shop_list[i];
                const element = document.querySelector(link);
                element.classList.remove('testtt');
                if(shop_id_list[i] === "true"){
                    localStorage.setItem(shop_list[i], 1);
                }else{
                    localStorage.setItem(shop_list[i], 0);
                    element.classList.add('testtt');
                }
            }
        }

        }catch (error) {
        console.error("エラーが発生しました:", error);
        alert("送信に失敗しました");
        }
    }
}