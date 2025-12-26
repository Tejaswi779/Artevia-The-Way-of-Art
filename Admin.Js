function showArtGreeting() {
  const name = document.getElementById("username").value.trim() || "there";
  const mood = document.getElementById("mood").value;
  const hours = new Date().getHours();

  // Time-based greeting
  let timeMsg =
    hours < 12 ? "Good Morning" :
    hours < 18 ? "Good Afternoon" :
    "Good Evening";


  let moodMsg = "";
  switch(mood.toLowerCase()) {
    case "creative":
      moodMsg = "🎨 Today is perfect to sketch or paint something new!";
      break;
    case "inspired":
      moodMsg = "✨ Let your inspiration flow into your gallery!";
      break;
    case "curious":
      moodMsg = "🔍 Explore new artists or art styles today!";
      break;
    case "relaxed":
      moodMsg = "🖌️ Take a calm moment with your favorite artwork.";
      break;
    default:
      moodMsg = "Enjoy your day at the gallery!";
  }

  const greetingText = `${timeMsg}, ${name}! ${moodMsg}`;
  const messageEl = document.getElementById("greetingMessage");
  messageEl.textContent = greetingText;

  // Add simple fade-in animation
  messageEl.style.animation = "none";
  void messageEl.offsetWidth;
  messageEl.style.animation = "fadeslide 0.8s ease";
}