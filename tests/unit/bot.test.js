import { getFallbackReply } from '../../js/bot.js';

describe('Bot Logic', () => {
    test('returns registration info when asked about register', () => {
        const reply = getFallbackReply('How do I register?');
        expect(reply).toContain('visit your state\'s official election website');
        expect(reply).toContain('15-30 days');
    });

    test('returns ID info when asked about identification', () => {
        const reply = getFallbackReply('What ID do I need?');
        expect(reply).toContain('government-issued photo ID');
    });

    test('returns date info when asked when is election day', () => {
        const reply = getFallbackReply('When is election day?');
        expect(reply).toContain('first Tuesday after the first Monday in November');
    });

    test('returns counting info when asked about counting', () => {
        const reply = getFallbackReply('How are votes counted?');
        expect(reply).toContain('electronic scanners and manual review');
    });

    test('returns generic fallback for unknown queries', () => {
        const reply = getFallbackReply('What is the weather like?');
        expect(reply).toContain('recommend visiting your local election authority\'s official website');
    });
    
    test('handles empty or undefined input gracefully', () => {
        const reply = getFallbackReply();
        expect(reply).toContain('recommend visiting your local election authority');
    });
});
