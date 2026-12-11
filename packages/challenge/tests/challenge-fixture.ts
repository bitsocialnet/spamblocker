import type { CommunityChallengeSetting, GetChallengeArgs } from "@pkcprotocol/pkc-js/dist/node/community/types.js";
import { vi } from "vitest";
import createChallenge from "../src/index.js";

// pkc-js always passes `log`. Tests that do not inspect it get this one.
export const createTestLog = (): GetChallengeArgs["log"] => {
    const log = Object.assign(vi.fn(), { error: vi.fn(), trace: vi.fn(), warn: vi.fn(), child: () => log });
    return log as unknown as GetChallengeArgs["log"];
};

type FixtureArgs = Omit<GetChallengeArgs, "log"> &
    Partial<Pick<GetChallengeArgs, "log">> & { challengeSettings: CommunityChallengeSetting };

export default function createChallengeFixture(settings: { challengeSettings?: CommunityChallengeSetting } = {}) {
    const makeChallenge = (entry?: CommunityChallengeSetting) =>
        createChallenge({ challengeSettings: entry ?? { name: "@bitsocial/spam-blocker-challenge" } });
    return {
        ...makeChallenge(settings.challengeSettings),
        getChallenge: ({ challengeSettings, ...args }: FixtureArgs) =>
            makeChallenge(challengeSettings).getChallenge({ log: createTestLog(), ...args }),
        validateChallengeSettings: ({ challengeSettings }: { challengeSettings: CommunityChallengeSetting }) =>
            makeChallenge(challengeSettings).validateChallengeSettings!(
                {} as Parameters<NonNullable<ReturnType<typeof createChallenge>["validateChallengeSettings"]>>[0]
            )
    };
}
