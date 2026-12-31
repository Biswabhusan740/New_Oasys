import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";

import {
  createRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// import {
//   // DEPLOYMENT_SECTION_CONTENT,
//   // DEPLOYMENT_STAGES,
// } from "../data/deployement.data";


// const STAGE_COUNT = DEPLOYMENT_STAGES.length;

import {
  JOURNEY_SCROLL_HEIGHT,
  JOURNEY_START,
  JOURNEY_END,
  clamp,
} from "./DeploymentJourney/journey.constants";
import { JourneyBackground } from "./DeploymentJourney/JourneyBackground";
import { JourneyConnections, getCardEdgeIntersection } from "./DeploymentJourney/JourneyConnections";
import { StageNode } from "./DeploymentJourney/StageNode";
import { JourneyStoryCard } from "./DeploymentJourney/JourneyStoryCard";
import { MobileJourney } from "./DeploymentJourney/MobileJourney";




function generateStageLayout() {
  return [
    {
      id: "discover",
      title: "Discover",
      number: "01",
      x: 9,
      y: 18,
      side: "left",
      align: "right",
      port: "left",
    },
    {
      id: "assess",
      title: "Assess",
      number: "02",
      x: 50,
      y: 3,
      side: "top",
      align: "center",
      port: "topLeft",
    },
    {
      id: "architect",
      title: "Architect",
      number: "03",
      x: 93,
      y: 18,
      side: "right",
      align: "left",
      port: "right",
    },
    {
      id: "build",
      title: "Build",
      number: "04",
      x: 98,
      y: 50,
      side: "right",
      align: "left",
      port: "rightLower",
    },
    {
      id: "integrate",
      title: "Integrate",
      number: "05",
      x: 93,
      y: 84,
      side: "right",
      align: "left",
      port: "bottomRight",
    },
    {
      id: "validate",
      title: "Validate",
      number: "06",
      x: 50,
      y: 100,
      side: "bottom",
      align: "center",
      port: "bottom",
    },
    {
      id: "deploy",
      title: "Deploy",
      number: "07",
      x: 9,
      y: 84,
      side: "left",
      align: "right",
      port: "bottomLeft",
    },
    {
      id: "optimize",
      title: "Optimize",
      number: "08",
      x: 5,
      y: 50,
      side: "left",
      align: "right",
      port: "leftLower",
    },
  ];
}

const STAGE_LAYOUT = generateStageLayout();



function getStageIndexFromProgress(progress, stageCount) {
  
  if (progress <= JOURNEY_START) {
    return 0;
  }

  if (progress >= JOURNEY_END) {
    return stageCount - 1;
  }

  const normalized = clamp(
    (progress - JOURNEY_START) / (JOURNEY_END - JOURNEY_START),
    0,
    0.999999,
  );

  return Math.min(
    stageCount - 1,
    Math.floor(normalized * stageCount),
  );
}








/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export function DeploymentJourney({data}) {


  const sectionRef = useRef(null);

  const ecosystemRef = useRef(null);

  const cardRef = useRef(null);

  const nodeRefs = useMemo(
    () =>
      data?.stages?.map(() =>
        createRef(),
      ),
    [],
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const [connectorGeometry, setConnectorGeometry] = useState([]);

  const [ecosystemSize, setEcosystemSize] = useState({
    width: 0,
    height: 0,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,

    offset: [
      "start start",
      "end end",
    ],
  });

  const headerOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.12],
    [1, 1, 0.5],
  );

  const headerY = useTransform(
    scrollYProgress,
    [0, 0.12],
    [0, -8],
  );

  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      const nextIndex = getStageIndexFromProgress(
        clamp(latest, 0, 1),
        data?.stages?.length
      );

      setActiveIndex((current) =>
        current === nextIndex
          ? current
          : nextIndex,
      );
    },
  );

  /* =======================================================
     ACTIVE DATA
     ======================================================= */

  const activeStage = useMemo(
    () =>
      data?.stages?.[activeIndex] ??
      data?.stages?.[0] ??
      {},
    [activeIndex, data?.stages],
  );

  const measureConnectors = useCallback(() => {
    const ecosystem = ecosystemRef.current;
    const card = cardRef.current;

    if (!ecosystem || !card) {
      return;
    }

    const ecosystemRect =
      ecosystem.getBoundingClientRect();

    const cardRect =
      card.getBoundingClientRect();

    if (
      ecosystemRect.width <= 0 ||
      ecosystemRect.height <= 0
    ) {
      return;
    }

    const nextGeometry = [];

    nodeRefs?.forEach((ref, index) => {
      const node = ref.current;
      const layout = STAGE_LAYOUT[index];

      if (!node || !layout) {
        return;
      }

      /*
       * Measure the actual dot instead of estimating its
       * position from the entire button.
       */

      const dot = node.querySelector(
        "[data-stage-dot]",
      );

      const targetRect =
        dot?.getBoundingClientRect() ??
        node.getBoundingClientRect();

      const start = {
        x:
          targetRect.left -
          ecosystemRect.left +
          targetRect.width / 2,

        y:
          targetRect.top -
          ecosystemRect.top +
          targetRect.height / 2,
      };

      const end = getCardEdgeIntersection(
        start,
        cardRect,
        ecosystemRect,
        layout.side,
      );

      nextGeometry.push({
        start,
        end,
      });
    });

    if (nextGeometry.length !== data?.stages?.length) {
      return;
    }

    setConnectorGeometry(nextGeometry);

    setEcosystemSize({
      width: ecosystemRect.width,
      height: ecosystemRect.height,
    });
  }, [nodeRefs]);

  /* =======================================================
     INITIAL MEASUREMENT
     ======================================================= */

  useLayoutEffect(() => {
    measureConnectors();
  }, [measureConnectors]);

  useEffect(() => {
    const ecosystem = ecosystemRef.current;
    const card = cardRef.current;

    if (!ecosystem || !card) {
      return;
    }

    let animationFrame = 0;

    const requestMeasure = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        measureConnectors();
      });
    };

    const resizeObserver = new ResizeObserver(
      requestMeasure,
    );

    resizeObserver.observe(ecosystem);
    resizeObserver.observe(card);

    window.addEventListener(
      "resize",
      requestMeasure,
      {
        passive: true,
      },
    );

    requestMeasure();

    return () => {
      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      window.removeEventListener(
        "resize",
        requestMeasure,
      );
    };
  }, [measureConnectors]);

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <section
      ref={sectionRef}
      id="how-we-deliver"
      style={{
        height: `${JOURNEY_SCROLL_HEIGHT}vh`,
      }}
      className="
        relative
        w-full
        bg-[#F8FCFF]
      "
     >
      {/* =================================================
          STICKY VIEWPORT
         ================================================= */}

      <div
        className="
          sticky
          top-0
          h-screen
          min-h-[700px]
          w-full
          overflow-hidden
          bg-[#F8FCFF]
          [isolation:isolate]
        "
      >
        <JourneyBackground />

        <motion.header
                  style={{
                    opacity: headerOpacity,
                    y: headerY,
                  }}
                  className="
                    relative
                    left-1/2
                    top-[26px]
                    z-50
                    w-[min(900px,calc(100%-40px))]
                    -translate-x-1/2
                    text-center
                  "
                >
        
                   <div
                    style={{
                      // opacity: headerInView ? 1 : 0,
                      // opacity:1,
                      // transform: headerInView ? "translateY(0)" : "translateY(30px)",
                      // transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
                    }}
                    // className="pb-3"
                  >
                    <h2
                      className="custom-header-text  font-bold tracking-tight mb-4"
                      style={{ color: "#1B1F24" }}
                    >
                      {data?.content?.title}
                    <br />
                      <span className="font-normal" style={{ color: "#2563EB" }}>{data?.content?.subtitle}</span>
                    </h2>
                  </div>
{/*         
                  <p
                    className="
                      mx-auto
                      mt-[15px]
                      hidden
                      max-w-[600px]
                      text-[11px]
                      leading-[1.55]
                      text-[#6D8794]
                      sm:block
                      lg:text-[12px]
                    "
                  >
                    {data?.content?.description}
                  </p> */}
                </motion.header>
                <div className="relative h-100">

        {/* <div className="absolute inset-0 z-10 flex flex-col px-5 pb-8 pt-[5.5rem] sm:px-8 lg:px-12"> */}
        <div className="absolute inset-0 z-10 flex flex-col px-100 pb-60 pt-[2.5rem] sm:px-8 lg:px-12">
         

          <div className="relative mx-auto mt-8 flex-1 w-full max-w-[1320px]">
            <div
              ref={ecosystemRef}
              className="absolute inset-0 hidden lg:block"
            >
              <JourneyConnections
                stagesData={data?.stages}
                geometry={connectorGeometry}
                width={ecosystemSize.width}
                height={ecosystemSize.height}
                activeIndex={activeIndex}
              />

              {data?.stages?.map((stage, index) => (
                <StageNode
                  key={stage.id}
                  stage={stage}
                  layout={STAGE_LAYOUT[index]}
                  active={index === activeIndex}
                  completed={index < activeIndex}
                  nodeRef={nodeRefs[index]}
                  onSelect={() => setActiveIndex(index)}
                />
              ))}

              <JourneyStoryCard
                stage={activeStage}
                cardRef={cardRef}
              />

              {/* <JourneyProgress activeIndex={activeIndex} /> */}
            </div>

            <div className="block h-full lg:hidden">
              <MobileJourney
                stagesData={data?.stages}
                stageCount={data?.stages?.length}
                stage={activeStage}
                activeIndex={activeIndex}
                onSelect={(index) => setActiveIndex(index)}
              />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
    