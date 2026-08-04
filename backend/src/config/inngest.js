// import { Inngest } from "inngest";

// // Create a client to send and receive events
// export const inngest = new Inngest({ id: "talkflow" });

// const syncUser = inngest.createFunction(
//   { id: "sync-user" },
//   { event: "clerk/user.created" },
//   async ({ event }) => {
//     await connectToDB();

//     const { id, email_addresses, first_name, last_name, image_url } =
//       event.data;

//     const newUser = new User({
//       email: email_addresses[0].email_address,
//       name: `${first_name || ""} ${last_name || ""}`,
//       image: image_url,
//       clerkId: id,
//     });
//   },
// );

// const deleteUserFromDB = inngest.createFunction(
//   { id: "delete-user-from-db" },
//   { event: "clerk/user.deleted" },
//   async ({ event }) => {
//     const { id } = event.data;
//     await User.deleteOne({ clerkId: id });
//     await deleteStreamsForUser(id.toString());
//   },
// );

// // Create an empty array where we'll export future Inngest functions
// export const functions = [syncUser,deleteUserFromDB];

import { Inngest } from "inngest";
import { connectDB } from "./db.js";
import { User } from "../models/user.modal.js";

export const inngest = new Inngest({
  id: "talkflow",
});

// Put this function here if you don't have a separate service file
const deleteStreamsForUser = async (userId) => {
  // Add your stream deletion logic here
  console.log("Deleting streams for user:", userId);
};

const syncUser = inngest.createFunction(
  {
    id: "sync-user",
    triggers: [
      {
        event: "clerk/user.created",
      },
    ],
  },
  async ({ event }) => {
    await connectDB();

    const { id, email_addresses, first_name, last_name, image_url } =
      event.data;

    await User.create({
      email: email_addresses[0].email_address,
      name: `${first_name || ""} ${last_name || ""}`,
      image: image_url,
      clerkId: id,
    });
  },
);

const deleteUserFromDB = inngest.createFunction(
  {
    id: "delete-user-from-db",
    triggers: [
      {
        event: "clerk/user.deleted",
      },
    ],
  },
  async ({ event }) => {
    const { id } = event.data;

    await User.deleteOne({
      clerkId: id,
    });

    await deleteStreamsForUser(id.toString());
  },
);

export const functions = [syncUser, deleteUserFromDB];
