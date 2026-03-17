import { Canvas } from "@react-three/fiber";
import "./App.css";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useState } from "react";
import * as THREE from "three";
import { partsData1, partsData2, partsData3, partsData4 } from "./parts";

function MainPart({
  shiftY = 0,
  centerCylinderPart,
  centerCylinerCapOnePart,
  centerCylinerCapTwoPart,
  centerTubeLeftPart,
  centerTubeRightPart,
  endCylindersPart,
  endCylindersTwoPart,
  setDesc,
}) {
  const curveLeft = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-40, shiftY + 6, 0),
        new THREE.Vector3(-50, shiftY + 6, 0),
        new THREE.Vector3(-60, shiftY + 0, 0),
        new THREE.Vector3(-70, shiftY + -6, 0),
        new THREE.Vector3(-80, shiftY + -6, 0),
      ]),
    [shiftY]
  );

  const curveRight = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(40, shiftY + 6, 0),
        new THREE.Vector3(50, shiftY + 6, 0),
        new THREE.Vector3(60, shiftY + 0, 0),
        new THREE.Vector3(70, shiftY + -6, 0),
        new THREE.Vector3(80, shiftY + -6, 0),
      ]),
    [shiftY]
  );

  const topCureveLeft = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-55, shiftY + 22.5, 0),
        new THREE.Vector3(-60, shiftY + 22.5, 0),
        new THREE.Vector3(-75, shiftY + 12, 0),
        new THREE.Vector3(-80, shiftY + 12, 0),
      ]),
    [shiftY]
  );

  const topCureveRight = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(55, shiftY + 22.5, 0),
        new THREE.Vector3(60, shiftY + 22.5, 0),
        new THREE.Vector3(75, shiftY + 12, 0),
        new THREE.Vector3(80, shiftY + 12, 0),
      ]),
    [shiftY]
  );

  // Handler to log mesh name and part data only for the topmost intersection
  const handleMeshClick = (e) => {
    if (e.intersections && e.intersections[0]?.object === e.object) {
      console.log(
        "name:",
        e.object.name,
        "partData:",
        e.object.userData?.partData
      );
      setDesc(e.object.userData?.partData?.description || "");
    }
  };
  return (
    <>
      <mesh
        name="centerCylinder"
        rotation={[0, 0, Math.PI / 2]}
        position={[0, shiftY, 0]}
        onClick={handleMeshClick}
        userData={{ partData: centerCylinderPart }}
      >
        <cylinderGeometry args={[8, 8, 24, 12]} />
        <meshBasicMaterial
          color={centerCylinderPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="centerCylinerCapOne"
        rotation={[0, 0, Math.PI / 2]}
        position={[-12, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: centerCylinerCapOnePart }}
      >
        <cylinderGeometry args={[12, 12, 10, 20]} />
        <meshBasicMaterial
          color={centerCylinerCapOnePart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="centerCylinerCapTwo"
        rotation={[0, 0, Math.PI / 2]}
        position={[12, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: centerCylinerCapTwoPart }}
      >
        <cylinderGeometry args={[12, 12, 10, 20]} />
        <meshBasicMaterial
          color={centerCylinerCapTwoPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="centerTubeLeft"
        rotation={[0, 0, Math.PI / 2]}
        position={[-12, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: centerTubeLeftPart }}
      >
        <cylinderGeometry args={[6, 6, 50, 12]} />
        <meshBasicMaterial
          color={centerTubeLeftPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="centerTubeRight"
        rotation={[0, 0, Math.PI / 2]}
        position={[12, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: centerTubeRightPart }}
      >
        <cylinderGeometry args={[6, 6, 50, 12]} />
        <meshBasicMaterial
          color={centerTubeRightPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="endCylinders"
        rotation={[0, 0, Math.PI / 2]}
        position={[36.5, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: endCylindersPart }}
      >
        <cylinderGeometry args={[9, 9, 12, 12]} />
        <meshBasicMaterial
          color={endCylindersPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh
        name="endCylindersTwo"
        rotation={[0, 0, Math.PI / 2]}
        position={[-36.5, shiftY + 0, 0]}
        onClick={handleMeshClick}
        userData={{ partData: endCylindersTwoPart }}
      >
        <cylinderGeometry args={[9, 9, 12, 12]} />
        <meshBasicMaterial
          color={endCylindersTwoPart?.issue ? 0xff0000 : "#B9B3B3"}
        />
      </mesh>
      <mesh name="curveLeft">
        <tubeGeometry args={[curveLeft, 64, 1.5, 12, false]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh name="curveRight">
        <tubeGeometry args={[curveRight, 64, 1.5, 12, false]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh name="box1" position={[0, shiftY + 12, 0]}>
        <boxGeometry args={[34, 8, 7]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh name="box2" position={[0, shiftY + 20.5, 0]}>
        <boxGeometry args={[26, 9, 7]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh
        name="topCylinder"
        rotation={[0, 0, Math.PI / 2]}
        position={[0, shiftY + 22.5, 0]}
      >
        <cylinderGeometry args={[2, 2, 110, 12]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh name="topCurveLeft">
        <tubeGeometry args={[topCureveLeft, 64, 2, 12, false]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
      <mesh name="topCurveRight">
        <tubeGeometry args={[topCureveRight, 64, 2, 12, false]} />
        <meshBasicMaterial color="#B9B3B3" />
      </mesh>
    </>
  );
}
function App() {
  const [desc, setDesc] = useState("");

  const connectingTube = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(85, -95, 2),
        new THREE.Vector3(105, -90, 2),
        new THREE.Vector3(107, -70, 2),
        new THREE.Vector3(107, -55, -2),
        new THREE.Vector3(107, -25, -2),
        new THREE.Vector3(109, -23, -2),
        new THREE.Vector3(111, -21, -2),
        new THREE.Vector3(151, -21, -2),
        new THREE.Vector3(153, -23, -2),
        new THREE.Vector3(153, -25, -2),
        new THREE.Vector3(153, -85, -2),
      ]),
    []
  );

  return (
    <div className="container">
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 350], fov: 75 }}>
          <OrbitControls enableDamping={false} />
          <MainPart
            shiftY={0}
            centerCylinderPart={partsData1.centerCylinderPart}
            centerCylinerCapOnePart={partsData1.centerCylinerCapOnePart}
            centerCylinerCapTwoPart={partsData1.centerCylinerCapTwoPart}
            centerTubeLeftPart={partsData1.centerTubeLeftPart}
            centerTubeRightPart={partsData1.centerTubeRightPart}
            endCylindersPart={partsData1.endCylindersPart}
            endCylindersTwoPart={partsData1.endCylindersTwoPart}
            setDesc={setDesc}
          />
          <MainPart
            shiftY={-37}
            centerCylinderPart={partsData2.centerCylinderPart}
            centerCylinerCapOnePart={partsData2.centerCylinerCapOnePart}
            centerCylinerCapTwoPart={partsData2.centerCylinerCapTwoPart}
            centerTubeLeftPart={partsData2.centerTubeLeftPart}
            centerTubeRightPart={partsData2.centerTubeRightPart}
            endCylindersPart={partsData2.endCylindersPart}
            endCylindersTwoPart={partsData2.endCylindersTwoPart}
            setDesc={setDesc}
          />
          <MainPart
            shiftY={37}
            centerCylinderPart={partsData3.centerCylinderPart}
            centerCylinerCapOnePart={partsData3.centerCylinerCapOnePart}
            centerCylinerCapTwoPart={partsData3.centerCylinerCapTwoPart}
            centerTubeLeftPart={partsData3.centerTubeLeftPart}
            centerTubeRightPart={partsData3.centerTubeRightPart}
            endCylindersPart={partsData3.endCylindersPart}
            endCylindersTwoPart={partsData3.endCylindersTwoPart}
            setDesc={setDesc}
          />
          <MainPart
            shiftY={-74}
            centerCylinderPart={partsData4.centerCylinderPart}
            centerCylinerCapOnePart={partsData4.centerCylinerCapOnePart}
            centerCylinerCapTwoPart={partsData4.centerCylinerCapTwoPart}
            centerTubeLeftPart={partsData4.centerTubeLeftPart}
            centerTubeRightPart={partsData4.centerTubeRightPart}
            endCylindersPart={partsData4.endCylindersPart}
            endCylindersTwoPart={partsData4.endCylindersTwoPart}
            setDesc={setDesc}
          />
          <mesh position={[-84, -20, 0]}>
            <boxGeometry args={[10, 185, 10]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[84, -20, 0]}>
            <boxGeometry args={[10, 185, 10]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[48, -110, 0]}>
            <boxGeometry args={[274, 10, 40]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[0, -95, 3]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[2, 2, 170, 12]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[180, -20, 0]}>
            <boxGeometry args={[10, 185, 10]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[130, -83, -2]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[3.5, 3.5, 90, 12]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh>
            <tubeGeometry args={[connectingTube, 64, 2, 12, false]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[132, 10, 0]}>
            <boxGeometry args={[87, 40, 15]} />
            <meshBasicMaterial color="#B9B3B3" />
          </mesh>
          <mesh position={[135, 20, 8]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[6, 6, 2, 12]} />
            <meshBasicMaterial color="0x00ffff" />
          </mesh>
          <mesh position={[135, 0, 8]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[6, 6, 2, 12]} />
            <meshBasicMaterial color="0x00ffff" />
          </mesh>
          <mesh position={[106, -38, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[6, 6, 2, 12]} />
            <meshBasicMaterial color="0x00ffff" />
          </mesh>
        </Canvas>
      </div>
      <div>{desc && <h2>Part Description: {desc}</h2>}</div>
    </div>
  );
}

export default App;
