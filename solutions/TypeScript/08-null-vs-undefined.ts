/**
 * Case Study 08: null vs undefined in TypeScript
 *
 * Challenge:
 * 1. Define a type `Profile` with `username` (string), `bio` (string or null),
 *    and optional `avatarUrl` (string).
 * 2. Create two profiles: one with a null bio and no avatar, and one with both fields set.
 * 3. Write a function `showProfile` that prints the username, a default message if bio
 *    is null, and a default avatar if `avatarUrl` is undefined.
 */

// ===== Challenge 1: Profile type =====
type Profile = {
  username: string;
  bio: string | null;
  avatarUrl?: string; // optional → can be undefined
};

// ===== Challenge 2: Two profiles =====
const profile1: Profile = {
  username: "john_doe",
  bio: null, // intentionally no bio
  // avatarUrl is omitted → undefined
};

const profile2: Profile = {
  username: "jane_smith",
  bio: "Software developer & coffee enthusiast",
  avatarUrl: "https://example.com/avatars/jane.jpg",
};

// ===== Challenge 3: showProfile function =====
function showProfile(profile: Profile): void {
  const DEFAULT_AVATAR = "https://example.com/avatars/default.png";

  console.log("=== User Profile ===");
  console.log(`Username: ${profile.username}`);

  // Handle null bio
  const bioDisplay: string =
    profile.bio === null ? "This user hasn't written a bio yet." : profile.bio;
  console.log(`Bio: ${bioDisplay}`);

  // Handle undefined avatarUrl
  const avatarDisplay: string = profile.avatarUrl ?? DEFAULT_AVATAR;
  console.log(`Avatar: ${avatarDisplay}\n`);
}

showProfile(profile1);
showProfile(profile2);

// ===== Edge case: explicitly undefined avatarUrl =====
const profile3: Profile = {
  username: "test_user",
  bio: "Just testing",
  avatarUrl: undefined, // explicitly undefined → same as omitted
};
showProfile(profile3);

console.log("--- Key Takeaway ---");
console.log("null  = intentionally empty (user hasn't set bio)");
console.log("undefined = not yet set / optional field not provided");

export {};
