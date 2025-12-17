
$(document).ready(function(){
        
  //Main Play Button Section 
        $("#myButton").click(function(){
        $("#dispatch-scene").show();
        $("#mainmenu").hide();
        });

  //dispatch starts
 const clickableImage = document.getElementById("clickable-image");
 const dialogueBox = document.getElementById("dialogue-box");
 const closeDialogueButton = document.getElementById("close-dialogue");
 const dialogueContent = document.getElementById("dialogue-content");

 // $('#dispatch-scene').css('background-image', 'url("https://codehs.com/uploads/50494867762ff759f657761243d600b6")');

 // Open dialogue box
    clickableImage.addEventListener("click", () => {
      dialogueBox.style.display = "block";
    });

    // Close dialogue box
    closeDialogueButton.addEventListener("click", () => {
      dialogueBox.style.display = "none";
    });

    // Handle option selection
    window.handleOption = function (option) {
      dialogueContent.innerHTML = `<p>${option}</p>
        <button class="option-btn" onclick="handleOption('The professors in there were all hanging out in the manor after the game against Albright. The lights flickered, and then they found President Maclaren dead next to a knife! I would be careful if I were you.')">What happened here?</button>
        <button class="option-btn" onclick="handleOption('Copy that. You are in charge.')"> I am going to figure out what happened, stay put.</button>`;
        };


  // }); //end menubutton

  $("#hitbox-right-center").click(function(){
    $("#dispatch-scene").hide();
    $("#main-hub").show();

        //main hub starts
        alert('main-hub') 
  }); //end transition

  // }); // end dispatch 


  // CINDY STARTED WORKING HERE

  // start main hub script
  //need to figure out a way to have the buttons hide and show different rooms.

  //Dispatch Section - Main Hub

      // main hub hitbox to living room
      $("#hitbox-mh-lr").click(function(){
        $("#living-room").show();
        $("#main-hub").hide();
        alert('living room');
      });
      

      // main hub hitbox to garage
      $("#hitbox-mh-g").click(function(){
        $("#garage").show();
        $("#main-hub").hide();
        alert('garage');
      });

      // main hub hitbox to kitchen
      $("#hitbox-mh-k").click(function(){
        $("#kitchen").show();
        $("#main-hub").hide();
        alert('kitchen');
      });
      
      
      // Show center-wrapper when needed
      $(".center-wrapper-mh").css("display", "flex");
      
      
  // end main hub script


  // Hitbox page link handling
  document.getElementById("hitbox-mh-lr").addEventListener("click", function () {
    window.location.href = "second_scene.html";
  });

  document.getElementById("hitbox-mh-g").addEventListener("click", function () {
    window.location.href = "third_scene.html";
  });

  document.getElementById("hitbox-mh-k").addEventListener("click", function () {
    window.location.href = "fourth_scene.html";
  });



}); //end doc.ready

