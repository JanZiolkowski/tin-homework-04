function modify_content(){
    const email = document.getElementById("email").value
    const name=document.getElementById("name").value;
    const surname=document.getElementById("surname").value;
    const type_of_user=document.getElementById("type_of_user").value

    const output = document.getElementById("section-output");

    document.getElementById("output_email").innerHTML= "Email: "+email;
    document.getElementById("output_name").innerHTML= "Name: "+name;
    document.getElementById("output_surname").innerHTML= "Surname "+surname;
    document.getElementById("output_type_of_user").innerHTML=  "Type of user: "+type_of_user
    document.getElementById("output_password").innerHTML= "Encrypted with proper password!"
    document.getElementById("output_summary").innerHTML = "Last Proper Output:"

    document.getElementById("section-form").style.gridColumnStart=2;
    document.getElementById("section-form").style.gridColumnEnd=3;

    // output.hidden=false;
    //
    // for (let x of output.children){
    //     x.hidden=false;
    // }
}