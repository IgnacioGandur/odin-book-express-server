import cron from "node-cron";

// Make an API call every 14 minutes to prevent Render from sleeping the app.
const keepServerAwake = async (serverUrl: string | undefined) => {
    if (!serverUrl) {
        throw new Error("You need to pass a server URL.");
    }

    try {
        cron.schedule("*/14 * * * *", async () => {
            await fetch(serverUrl).then((response) => {
                console.log("Pinged!");
                console.log("Response status is:", response.status);
            });
        });
    } catch (error) {
        console.error("Keeping server awake failed:", error);
    }
};

export default keepServerAwake;
