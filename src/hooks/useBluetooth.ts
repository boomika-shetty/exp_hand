import { useState, useCallback } from 'react';

export const useBluetooth = () => {
  const [device, setDevice] = useState<BluetoothDevice | null>(null);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(async () => {
    try {
      if (!navigator.bluetooth) {
        throw new Error('Bluetooth not supported in this browser.');
      }

      const device = await navigator.bluetooth.requestDevice({
        filters: [{ namePrefix: 'ExpressiveGlove' }],
        optionalServices: ['battery_service', '0000180d-0000-1000-8000-00805f9b34fb'] // Example UUIDs
      });

      const server = await device.gatt?.connect();
      setDevice(device);
      setError(null);
      return server;
    } catch (err: any) {
      if (err.name === 'NotFoundError' || err.message.includes('User cancelled')) {
        console.log('User cancelled device selection');
        return null;
      }
      console.error(err);
      setError(err.message || 'Failed to connect');
      return null;
    }
  }, []);

  const disconnect = useCallback(() => {
    if (device && device.gatt?.connected) {
      device.gatt.disconnect();
    }
    setDevice(null);
  }, [device]);

  return { connect, disconnect, device, error };
};
