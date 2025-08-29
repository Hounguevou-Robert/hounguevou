document.getElementById("contactForm").addEventListener("submit", function(e){
    //recuperation des valeurs
    let params = {
        entreprise:
        document.getElementById("entreprise").value ,
        email:
        document.getElementById("email").value ,
    };

    if(entreprise && email){
       alert( "Merci "+entreprise+"✅Message envoyé avec succès !"); 
       document.getElementById(contactForm).reset() ;
    } else {
        alert("❌ Erreur lors de l'envoi ,Veuillez verifier tous les champs")
    }

    // //Envoi avec EmailJS
    // emailjs.send("MON_SERVICE8ID","MON_TEMPLATE_ID",params).then(function(response){
    //     alert("✅Message envoyé avec succès !");

    //     document.getElementById("contactForm").requestFullscreen();
    // }, function(error){
    //     alert("❌ Erreur lors de l'envoi : " + JSON.stringify(error));
    // });
});

// const modal=document.getElementById("mymodal");
//    const OpenModalBtn=document.getElementById("OpenModalBtn");
//    const confirmBtn=document.getElementById("confirmBtn");
//    const cancelBtn=document.getElementById("cancelBtn");

//     OpenModalBtn.onclick = function(){
//         modal.style.display = "block";
//     }

//     confirmBtn.onclick=function(){
//         alert("vous avez confirmé");
//         modal.style.display="none";
//     }

//     cancelBtn.onclick=function(){
//         modal.style.display="none"; 
//     }

//     window.onclick=function(event){
//       if(event.target==modal ){
//         modal.style.display="none";
//       }
//     }
//     document.write("Salut");

