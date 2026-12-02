import type { CommunityChallengeSetting, GetChallengeArgs } from "@pkcprotocol/pkc-js/dist/node/community/types.js";
import createChallenge from "../src/index.js";

type FixtureArgs = GetChallengeArgs & { challengeSettings: CommunityChallengeSetting };

export default function createChallengeFixture(settings: { challengeSettings?: CommunityChallengeSetting } = {}) {
    const makeChallenge = (entry?: CommunityChallengeSetting) =>
        createChallenge({ challengeSettings: entry ?? { name: "@bitsocial/spam-blocker-challenge" } });
    return {
        ...makeChallenge(settings.challengeSettings),
        getChallenge: ({ challengeSettings, ...args }: FixtureArgs) => makeChallenge(challengeSettings).getChallenge(args),
        validateChallengeSettings: ({ challengeSettings }: { challengeSettings: CommunityChallengeSetting }) =>
            makeChallenge(challengeSettings).validateChallengeSettings!(
                {} as Parameters<NonNullable<ReturnType<typeof createChallenge>["validateChallengeSettings"]>>[0]
            )
    };
}
