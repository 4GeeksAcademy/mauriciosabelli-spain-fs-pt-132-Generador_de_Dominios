const names = ["mau", "mauri", "mauricio"];
const surnames = ["sabelli"];
const professions = ["designer", "developer"];
const extensions = [".com", ".es"];

for (let name of names) {
  for (let surname of surnames) {
    for (let profession of professions) {
      for (let extension of extensions) {
        console.log(name+surname+profession+extension);
      }
    }
  }
}