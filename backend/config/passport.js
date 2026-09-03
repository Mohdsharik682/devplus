const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const User = require("../models/user.model");

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "http://localhost:4000/user/github/callback",
    },

    async (accessToken, refreshToken, profile, done) => {
      try {

        let user = await User.findOne({
          githubId: profile.id.toString(),
        });

        if (!user) {
          user = await User.create({
            githubId: profile.id.toString(),
            githubUsername: profile.username,
            githubAvatar: profile.photos?.[0]?.value,
            githubAccessToken: accessToken,
            name: profile.displayName || profile.username,
          });
        } else {
          user.githubAccessToken = accessToken;
          user.githubUsername = profile.username;
          user.githubAvatar = profile.photos?.[0]?.value;

          await user.save();
        }

        return done(null, user);

      } catch (error) {
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;