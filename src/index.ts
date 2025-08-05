import { FirebaseService } from "./services/firebase.service";
import Scanner from "@codeea/scanner"
const scanner = new Scanner();

async function main() {


  const firebaseService = new FirebaseService();

  try {
    // const fcmToken = "eIFLBONrXkYHstTroNz6qi:APA91bEOueTElWfG_6ohfZwbwBFJVAs844k3l-GSbg1o3FVkAFBiM6aWnuDBhwySTC99UPv4Xjbg8e-kpH08ws1lUbFaSGha8KTVShKV-QwlvMw1hwLDGNU"

    const fcmToken = await scanner.question("Informe o token FCM:\n");
    const title = await scanner.question("Informe o título da mensagem:\n");
    const message = await scanner.question("Informe o texto da mensagem:\n");
    firebaseService.sendMessages(title, message, [fcmToken])
  } catch (error) {
    console.log(error);
  }
}

(async () => {
  await main();
  await scanner.close();
})();
