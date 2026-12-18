import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { APP_AUTH } from "./index";
import type { ResponseI } from "../../../types/types";
import type { userI } from "../../redux/auth/type";
import { createDefaultSettings } from "./db/settings";

export const completeRegistrationSettings = async (uid: string): Promise<ResponseI<null>> => {
  if (APP_AUTH.currentUser?.uid !== uid) {
    return { ok: false, code: "settings/user-changed" };
  }
  try {
    await createDefaultSettings(uid);
    return { ok: true };
  } catch (error) {
    console.error("Unable to create account settings:", error);
    return { ok: false, code: "settings/create-failed" };
  }
};

export const onRegistartionApi = async (email: string, password:string):Promise<ResponseI<userI >> => {
  try {
    const data = await createUserWithEmailAndPassword(
      APP_AUTH,
      email,
      password
    );
    const settings = await completeRegistrationSettings(data.user.uid);
    if (!settings.ok) {
      return { ok: false, code: settings.code, data: { email: data.user.email || "", uid: data.user.uid } };
    }
    return { ok: true, data: { email: data.user.email||""   , uid:data.user.uid} }
  } catch (error : any) {
    const code = error.code as string
    return { ok: false, code}
  }
}


// signInWithEmailAndPassword
export const onLoginApi = async (email:string, password:string):Promise<ResponseI<userI >> => {
  try {
    const data = await signInWithEmailAndPassword(
      APP_AUTH,
      email,
      password
    )
    return { ok: true,  data:{email:data.user.email||"", uid:data.user.uid}  }
  } catch (error:any) {
    const code = error.code as string;
    return { ok: false,  code }
  }
}



