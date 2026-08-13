function num_gerenate(){
    const show_num = document.getElementById("show_num");
    const min = 1;
    const max = 100;
    let num = Math.round(Math.random() * max);
    show_num.innerText = num;
    console.log(num);
};