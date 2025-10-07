import passport from "passport";
import { config } from "./env";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { registerWithGoogle } from "../helper/db";

passport.use(
  new GoogleStrategy(
    {
      clientID: config.google.clientId,
      clientSecret: config.google.clientSecret,
      callbackURL: config.google.callbackUrl,
      passReqToCallback: true,
    },
    registerWithGoogle
  )
);

export default passport;
