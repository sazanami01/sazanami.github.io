function getToday(){
    const today = new Date();
    const day = today.getDay();
    let week = '';
    switch (day){
        case 1:
            week = '月曜日';
            break;
        case 2:
            week = '火曜日';
            break;
        case 3:
            week = '水曜日';
            break;
        case 4:
            week = '木曜日';
            break;
        case 5:
            week = '金曜日';
            break;
        case 6:
            week = '土曜日';
            break;
        case 0:
            week = '日曜日';
            break;
    }
    return week
}

async function getShop_CrowdLevel(){
    //const URL = "https://script.google.com/macros/s/AKfycbz94jx06pcgwW4i6ZZyReFlA-hzQYX19nQb7sMfFgVGnCllHSgKufKbncpOoxutOqGr/exec"
    const week = getToday();
    const element = document.querySelector('.banner');
    console.log(element);
    const shop_tag = ['Ajiman','Mendokoro','Sukiya']
    console.log(week);

    try {
        const response = await fetch(URL, {
            method: "POST", 
            body: JSON.stringify({
                action:"GET",
                day:week
            })
        });
        const result = await response.text();
        const result_data = result.split('["');
        let ave_list = [];
        console.log(result_data)
        //console.log(result_data.length)
        for(let i=2;i<result_data.length;i++){
            if(i > 4){
                break;
            }
            let sum_data = 0;
            //console.log(sum_data);
            let result_one_data = result_data[i]
            result_one_data = result_one_data.split(',');
            //console.log(result_one_data);
            for(let j=1; j < result_one_data.length-1;j++){
                if(j === result_one_data.length-1){
                    const miniData = result_one_data[j].split(']')
                    sum_data = sum_data + parseInt(miniData[0],10);
                    //console.log(sum_data,miniData[0]);
                }else{
                    sum_data = sum_data + parseInt(result_one_data[j],10);
                    //console.log(sum_data,result_one_data[j]);
                }
            }
            const ave_data = sum_data / (result_one_data.length-1);
            ave_list.push([ave_data,shop_tag[i-2]]);
            if(ave_data <= 0.3){
                document.getElementById(shop_tag[i-2]).src = "./png/Available_icon.png";
            }else if(ave_data <= 0.7){
                document.getElementById(shop_tag[i-2]).src = "./png/BitCrowded_icon.png";
            }else{
                document.getElementById(shop_tag[i-2]).src = "./png/VeryCrowded_icon.png";
            }
        }
        console.log(ave_list);
       
    }catch (error) {
        console.error("エラーが発生しました:", error);
        alert("送信に失敗しました");
    }
}