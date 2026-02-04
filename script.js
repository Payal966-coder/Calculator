let field = document.querySelector(`#display`);
    let sound = document.getElementById("clickSound");
    field.value = '';

    function playSound() {
      sound.currentTime = 0;
      sound.play();
    }

    function setVal(val) {
      field.value += val;
    }
    function allclr() {
      field.value = "";
    }
    function result() {
      try {
        field.value = eval(field.value);
      } catch {
        field.value = "Error";
      }
    }
    function del() {
      field.value = field.value.substr(0, field.value.length - 1);
    }
    function percent() {
      try {
        field.value = eval(field.value) / 100;
      } catch {
        field.value = "Error";
      }
    }