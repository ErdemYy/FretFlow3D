/* eslint-disable react-hooks/immutability */
import { useEffect, useMemo } from 'react';
import { useLoader, useThree } from '@react-three/fiber/native';
import { PMREMGenerator } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { getPrototypeEnvironmentAsset } from '../modelRegistry';

function StudioEnvironment({ asset }: { asset: string }) {
  const renderer = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const source = useLoader(HDRLoader, asset);
  const environment = useMemo(() => {
    const generator = new PMREMGenerator(renderer);
    const target = generator.fromEquirectangular(source);
    generator.dispose();
    return target;
  }, [renderer, source]);
  useEffect(() => {
    const previous = scene.environment;
    scene.environment = environment.texture;
    return () => { scene.environment = previous; environment.dispose(); };
  }, [environment, scene]);
  return null;
}

export function PrototypeEnvironment() {
  const asset = getPrototypeEnvironmentAsset();
  return asset ? <StudioEnvironment asset={asset} /> : null;
}
