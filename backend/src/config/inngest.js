import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "talkflow" });

const syncUser = inngest.createFunction(
  { id: "sync-user" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    await connectToDB();

    const { id, email_addresses, first_name, last_name, image_url } =
      event.data;

    const newUser = new User({
      email: email_addresses[0].email_address,
      name: `${first_name || ""} ${last_name || ""}`,
      image: image_url,
      clerkId: id,
    });
  },
);

const deleteUserFromDB = inngest.createFunction(
  { id: "delete-user-from-db" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    const { id } = event.data;
    await User.deleteOne({ clerkId: id });
    await deleteStreamsForUser(id.toString());
  },
);

// Create an empty array where we'll export future Inngest functions
export const functions = [syncUser,deleteUserFromDB];
