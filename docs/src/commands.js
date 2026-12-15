// Slash commands registered in dataHandler.js. Each description follows the
// handler in slashCommands/ so the page matches what the bot actually does.
const commands = [
    {
        group: 'Info',
        name: 'help',
        status: 'Unfinished',
        options: [],
        text: 'Registered as “Shows you all the help you will need!” The handler builds a help card with links to the AKS site and this repository, but the reply is commented out, so the command currently sends nothing.',
    },
    {
        group: 'Info',
        name: 'info',
        options: [],
        text: 'Replies with a “Hi, I am AKS Bot” card and a Visit me button that opens angks.github.io. The card description is still placeholder text.',
    },
    {
        group: 'Info',
        name: 'ping',
        options: [],
        text: 'Registered as “Reply with pong!” The handler posts “Pinging” in the channel instead.',
    },
    {
        group: 'Info',
        name: 'date',
        options: [],
        text: 'Posts the current date and time, as set on the computer running the bot.',
    },
    {
        group: 'Messages',
        name: 'echo',
        options: [{ name: 'text', type: 'text', required: true }],
        text: 'Replies with exactly the text you enter.',
    },
    {
        group: 'Messages',
        name: 'convert',
        options: [{ name: 'text', type: 'text', required: true }],
        text: 'Rewrites your text in doggo lingo by swapping random words for bark, ruff, pupper, floof and similar. For 15 seconds, a Show Original button adds your original text to the reply.',
    },
    {
        group: 'Fun',
        name: 'congratulate',
        options: [{ name: 'username', type: 'member' }],
        text: 'Draws a 700 × 250 banner with the member’s avatar on a doge background and replies with a congratulations message that mentions them. Pick a member, because the banner needs one.',
    },
    {
        group: 'Fun',
        name: 'doggo',
        options: [{ name: 'doggo', type: 'number' }],
        text: 'Generates Doggo Ipsum placeholder text: Shakespeare passages with random words swapped for doggo words. The number sets how many paragraphs to generate, and the option suggests up to three.',
    },
    {
        group: 'Koins',
        name: 'beg',
        options: [],
        text: 'Gives you a random 1–100 koins, adds them to your balance in the bot’s MongoDB database and replies with a coin card showing the amount.',
    },
    {
        group: 'Koins',
        name: 'profile',
        options: [{ name: 'user', type: 'member' }],
        text: 'Draws a profile card with the avatar, level and koin balance stored for a member. Without a member, it shows your own card. New members start at level 1 with 0 koins.',
    },
    {
        group: 'Study',
        name: 'study',
        options: [],
        text: 'Opens a study thread named after you with Start and Stop buttons. Press Start within 30 seconds to begin a Pomodoro session of 25-minute study blocks and 5-minute breaks, with the timer updated every minute. Stop ends the session.',
    },
    {
        group: 'Music',
        name: 'play',
        status: 'Unfinished',
        options: [{ name: 'url', type: 'song name or URL' }],
        text: 'Registered to search for and queue a song. The handler currently replies “Currently Work in progress!”',
    },
]

export default commands
