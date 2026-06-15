import React from 'react';
import { Text } from 'react-native';
import { render, screen } from '@testing-library/react-native';

// This is a repro for a react-native testing-library cleanup bug. The test is expected to fail but the real
// problem is that after failure node stays alive forever.
test('should exit nicely when a findByTestId encounters a throw', async () => {
    await render(<Text>Element tree that cannot be formatted</Text>);

    jest.spyOn(screen, 'toJSON').mockImplementation(() => {
        throw new RangeError('Invalid string length');
    });

    expect(
        await screen.findByTestId('missing-element', undefined, { timeout: 10, interval: 5 }),
    ).toBeDefined();
}, 100);

// This is a repro for a react-native testing-library cleanup bug. The test is expected to fail but the real
// problem is that after failure node stays alive until the findByTestId timeout itself expires.
test('should not keep Node alive when Jest aborts a findBy query whose timeout decoration throws', async () => {
    await render(<Text>Element tree that cannot be formatted</Text>);

    jest.spyOn(screen, 'toJSON').mockImplementation(() => {
        throw new RangeError('Invalid string length');
    });

    expect(await screen.findByTestId('missing-element')).toBeDefined();
}, 100);
