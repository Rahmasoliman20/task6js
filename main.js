
let maindiv=document.getElementById("cards");
 let childdiv=document.createElement("div");
childdiv.setAttribute( "class","childdiv");

 let childdiv2=document.createElement("div");
childdiv2.setAttribute( "class","childdiv");

 let childdiv3=document.createElement("div");
childdiv3.setAttribute( "class","childdiv");
// =============================div1====================================================/
let heading=document.createElement("h1");
heading.textContent="bella paolo";
let pragraph=document.createElement("p");
pragraph.textContent=" dicta fugiat fuga ducimus beataedolore neque repudiandae, in eum odit tempore cumque facilis laboriosam aperiam enim vero.m";
let image=document.createElement("img");
image.setAttribute("src","https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg")
image.style.width="250px";

// ==========================================div2==========================================
let heading2=document.createElement("h1");
heading2.textContent="mohamed ahmed";
let pragraph2=document.createElement("p");
pragraph2.textContent=" dicta fugiat fuga ducimus beataedolore neque repudiandae, in eum odit tempore cumque facilis laboriosam aperiam enim vero.m";
let image2=document.createElement("img");
image2.setAttribute("src","https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg");
image2.style.width="250px";
// ================================================div3==============================================
let heading3=document.createElement("h1");
heading3.textContent="Ali salem";
let pragraph3=document.createElement("p");
pragraph3.textContent=" dicta fugiat fuga ducimus beataedolore neque repudiandae, in eum odit tempore cumque facilis laboriosam aperiam enim vero.m";
let image3=document.createElement("img");
image3.setAttribute("src","https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg");
image3.style.width="250px";

// ===========================================bilding the structure===========================================
maindiv.appendChild(childdiv);
maindiv.appendChild(childdiv2);
maindiv.appendChild(childdiv3);
childdiv.appendChild(image);
childdiv2.appendChild(image2);
childdiv3.appendChild(image3);
childdiv.appendChild(heading);
childdiv2.appendChild(heading2);
childdiv3.appendChild(heading3);
childdiv.appendChild(pragraph);
childdiv2.appendChild(pragraph2);
childdiv3.appendChild(pragraph3);
document.body.appendChild(maindiv);
// ====================================================style main div=======================================
maindiv.style.display="flex";
maindiv.style.gap="15px";
maindiv.style.padding="10px";
maindiv.style.background="gray";
// =================================style child div=========================================   
let colordiv= document.querySelectorAll(".childdiv");
  colordiv.forEach(childdiv => {
    childdiv.style.background="black";
    childdiv.style.margin="10px";
    childdiv.style.borderRadius="10px";
    childdiv.style.color="white";
  });

