import { credential } from "firebase-admin";
import { initializeApp } from "firebase-admin/app";
import { getMessaging, MulticastMessage } from "firebase-admin/messaging";
import path from "node:path";

export class FirebaseService {
  constructor() {
    const certPath = path.resolve(__dirname, "../../credentials");
    const certFile =
      process.env.FIREBASE_CERT_FILE || "firebase-credentials.json";
    initializeApp({
      credential: credential.cert(path.join(certPath, certFile)),
    });
  }

  public async sendMessages(title: string, text: string, tokens: string[]) {
    const message: MulticastMessage = {
      notification: {
        title,
        body: text,
      },
      android: {
        priority: "high",
        data: {
          type: "message",
          text,
        },
      },
      apns:{
        payload: {
          aps: {
            alert: {
              title,
              body: text,
            },
          },
        },

      },
      tokens,
    };
    const response = await getMessaging().sendEachForMulticast(message);
    const error = response["responses"][0]["error"];
    console.log(response["responses"][0]);
    console.log(error);
  }
}
