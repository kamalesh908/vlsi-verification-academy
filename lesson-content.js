// Lesson notes for VLSI Verification Academy. Educational material for independent study.
window.lessonContent = {
  "rtl": [
    [
      "Combinational and sequential logic",
      "Combinational outputs depend only on current inputs. Sequential logic stores state and changes in response to a clock or control event.",
      "Identify which signals must retain their value between clock edges; those require storage such as a flip-flop or latch."
    ],
    [
      "FSM design and coding styles",
      "An FSM contains a state register, next-state logic and output logic. Moore outputs depend on state; Mealy outputs may depend on state and inputs.",
      "Draw a state diagram for a two-state request/ready controller and define every transition."
    ],
    [
      "Verilog modules, ports and operators",
      "A module defines a hardware block and its interface. Continuous assignments describe combinational relationships; procedural blocks describe behavioral logic.",
      "Write a parameterized 8-bit comparator and test equal, less-than and greater-than cases."
    ],
    [
      "Blocking vs nonblocking assignments",
      "Use blocking assignments (=) for ordered procedural calculations and nonblocking assignments (<=) for clocked state updates. Mixing styles carelessly can create simulation races.",
      "Write a two-register pipeline using nonblocking assignments and predict its values over three clock edges."
    ],
    [
      "Testbench basics and event scheduling",
      "A testbench drives inputs, observes outputs and checks expected behavior. Understand time units, delays, event regions and race-free sampling.",
      "Add reset, directed vectors and a self-checking comparison to a small adder testbench."
    ]
  ],
  "sv": [
    [
      "Data types, arrays and queues",
      "Use logic for 4-state signals, bit for 2-state values, enum for readable states, and packed/unpacked arrays for structured data. Queues support dynamic push and pop operations.",
      "Create a queue of bytes, push three values, pop one and check the remaining size."
    ],
    [
      "Tasks, functions and interfaces",
      "Functions return a value without consuming simulation time. Tasks can contain timing controls. Interfaces bundle signals and can define modports for driver/monitor directions.",
      "Create an interface for valid/ready/data and define separate driver and monitor modports."
    ],
    [
      "Classes, inheritance and polymorphism",
      "Classes model transactions and reusable objects. Inheritance extends a base class; virtual methods enable runtime polymorphism.",
      "Create a base packet class and an extended packet with an additional field; override a print method."
    ],
    [
      "Constraints and randomization",
      "Constraints describe legal randomized values declaratively. Use inside, dist, implication and solve-before carefully; check randomize() return status.",
      "Randomize an aligned address in a bounded range and constrain transfer size to legal values."
    ],
    [
      "Functional coverage and covergroups",
      "Covergroups measure whether planned values and scenarios occurred. Coverpoints create bins; crosses measure combinations. Coverage complements—not replaces—checking.",
      "Cover operation type and burst length, then add a cross to ensure each combination is exercised."
    ]
  ],
  "uvm": [
    [
      "UVM architecture and component hierarchy",
      "A UVM test creates an environment. The environment contains agents, scoreboards and coverage components. Agents commonly contain sequencer, driver and monitor.",
      "Sketch a testbench hierarchy for a simple APB peripheral and label active versus passive components."
    ],
    [
      "Driver, monitor and sequencer",
      "A sequence creates transactions, a sequencer arbitrates them, and a driver converts them to pin-level activity. A monitor observes pins and reconstructs transactions without driving them.",
      "Describe the path of one write transaction from sequence item to DUT pins and back to monitor."
    ],
    [
      "Sequence and sequence item",
      "A sequence item is a transaction object containing fields such as address, data and operation. A sequence creates and sends items to a sequencer using start_item and finish_item.",
      "Define a read/write transaction class and write a sequence that sends one write followed by one read."
    ],
    [
      "Factory, configuration database and phases",
      "The factory supports type and instance overrides. The configuration database shares settings through component hierarchy. Phases coordinate build, connect, run and reporting activities.",
      "Explain when you would use a factory override instead of directly constructing a derived component."
    ],
    [
      "TLM ports, analysis exports and scoreboard",
      "TLM connects components through typed interfaces. Analysis ports broadcast observed transactions to subscribers such as scoreboards and coverage collectors.",
      "Design a scoreboard flow with monitor analysis ports and an expected-versus-actual comparison."
    ],
    [
      "UVM RAL and register verification",
      "The register abstraction layer models registers and fields, supports frontdoor/backdoor access and predicts mirrored values. Adapter and predictor connect bus transactions to the model.",
      "Plan tests for reset values, writable fields, read-only fields and reserved bits."
    ]
  ],
  "sva": [
    [
      "Immediate and concurrent assertions",
      "Immediate assertions check an expression at the point of procedural execution. Concurrent assertions sample signals on a clocking event and evaluate temporal behavior.",
      "Write an immediate assertion for a calculated result and a clocked assertion for a control signal."
    ],
    [
      "Sequences and properties",
      "A sequence describes a temporal pattern; a property expresses a requirement about that pattern. Repetition and concatenation operators build multi-cycle behavior.",
      "Describe a request followed by a grant within a bounded number of cycles."
    ],
    [
      "Implication and delay operators",
      "Overlapping implication (|->) starts the consequent on the same sampled cycle; non-overlapping implication (|=>) starts it on the next sampled cycle. ## specifies cycle delays.",
      "Write an assertion that valid must be followed by ready on the next cycle, under the correct protocol assumptions."
    ],
    [
      "Disable iff and reset behavior",
      "disable iff aborts an active property when its reset condition is true. Reset polarity and sampling must match the design specification.",
      "Add a reset disable condition to a property and consider what happens if reset asserts during a pending sequence."
    ],
    [
      "Assertion coverage and debugging",
      "Assertions detect violations; cover property records that a temporal scenario occurred. A failure trace should be inspected for antecedent, consequent, reset and sampling behavior.",
      "Create a cover property for a legal handshake and explain how it differs from an assert property."
    ]
  ],
  "formal": [
    [
      "Simulation vs formal verification",
      "Simulation checks selected traces generated by tests. Formal tools mathematically explore legal state/input combinations under assumptions and attempt to prove properties or produce counterexamples.",
      "For a FIFO, list behaviors that directed simulation may miss and properties that can describe them."
    ],
    [
      "Assertions, assumptions and covers",
      "Assertions are obligations to prove. Assumptions constrain the environment to legal behavior. Covers ask the engine to find a reachable scenario.",
      "Separate DUT requirements from environment rules for a ready/valid interface."
    ],
    [
      "Bounded model checking concepts",
      "Bounded checking explores behavior up to a selected depth. A result may be a counterexample within the bound or a proof depending on engine and proof method.",
      "Explain why failure to find a bug up to depth N is not automatically an unbounded proof."
    ],
    [
      "Proof convergence and vacuity",
      "Complex state spaces can make proofs difficult. Vacuity occurs when an implication passes because its antecedent never happens; cover properties help expose unreachable scenarios.",
      "For every implication assertion, add a cover for its antecedent and check reachability."
    ],
    [
      "Counterexample analysis",
      "A counterexample is a trace showing how assumptions and inputs lead to a property violation. Debug from the first divergence, checking reset, constraints and design state.",
      "Trace a failing FIFO property cycle by cycle and identify the earliest incorrect state transition."
    ],
    [
      "Formal apps and sign-off considerations",
      "Formal can be used for control logic, connectivity, protocol properties, equivalence and selected safety checks. Sign-off requires reviewed assumptions, proof status and coverage of intended properties.",
      "Prepare a checklist of assumptions, proven properties, inconclusive properties and reviewed counterexamples."
    ]
  ],
  "lec": [
    [
      "Why and when LEC is performed",
      "Logical equivalence checking verifies that two design representations implement the same defined behavior. It is commonly run after synthesis and during implementation transformations.",
      "List transformations such as Boolean optimization and technology mapping that should preserve logic behavior."
    ],
    [
      "Golden vs revised design",
      "The golden design is the reference representation; the revised design is the implementation being checked. Correct setup ensures matching clocks, resets, constraints and parameterization.",
      "Identify which RTL and synthesized netlist versions should be compared for a synthesis equivalence run."
    ],
    [
      "Compare points and partitions",
      "Compare points are corresponding signals or state elements checked for equivalence. Partitioning divides a large comparison into manageable cones of logic.",
      "Explain how a mismatch at a register output can help narrow the failing logic cone."
    ],
    [
      "Black boxes and setup constraints",
      "Black boxes abstract unavailable or intentionally excluded modules. Incorrect black-boxing, mapping or constraints can hide real mismatches or create false failures.",
      "Review a hypothetical LEC setup and identify an over-broad black-box rule."
    ],
    [
      "Common mismatch debug scenarios",
      "Common causes include reset mismatch, undriven signals, width/sign differences, unsupported constructs, memory modeling and incorrect compare-point mapping.",
      "Build a debug checklist that starts with the first failing compare point and traces its fan-in."
    ]
  ],
  "gls": [
    [
      "RTL vs gate-level simulation",
      "RTL simulation checks behavior at the abstraction level of the RTL. Gate-level simulation runs a mapped netlist and can expose reset, initialization, X-propagation and timing-related issues.",
      "Compare what an RTL test and a gate-level test can reveal about an uninitialized register."
    ],
    [
      "SDF generation and annotation",
      "SDF contains timing data such as cell and interconnect delays, generated from implementation/timing flows. Annotation applies these delays to the gate-level simulation model.",
      "Explain why the SDF must correspond to the exact netlist and timing corner used for the run."
    ],
    [
      "Timing checks and timing notifiers",
      "Specify timing checks monitor setup, hold, pulse width and related constraints in simulation models. Violations may trigger notifier changes and X behavior.",
      "Identify which timing check is relevant when data changes too soon after the active clock edge."
    ],
    [
      "Setup, hold and slack",
      "Setup requires data to arrive sufficiently before the capture edge; hold requires it to remain stable after the edge. Slack is the difference between required and arrival time under the tool's convention.",
      "Classify positive and negative setup slack and explain why hold violations need a different fix from setup violations."
    ],
    [
      "GLS debug and timing-aware tests",
      "GLS debug correlates the failing time and path with waveforms, SDF annotation, timing checks and the originating RTL behavior. Not every timing issue is best found by simulation; STA analyzes paths comprehensively.",
      "Create a checklist for a GLS failure: annotation warnings, reset sequence, X source, timing notifier and failing path."
    ]
  ],
  "cov": [
    [
      "Verification plan and test scenarios",
      "A verification plan maps requirements to scenarios, stimulus, checkers and coverage goals. Each test should have a clear objective and pass/fail criteria.",
      "Write test objectives for reset, normal read/write, back-to-back access and illegal access."
    ],
    [
      "Code vs functional coverage",
      "Code coverage measures exercised implementation structures such as line, branch, toggle and FSM coverage. Functional coverage measures specified features and scenarios.",
      "Give one example where code coverage is high but an important protocol scenario is still untested."
    ],
    [
      "Coverpoints, bins and crosses",
      "Coverpoints sample values into bins. Cross coverage measures combinations of coverpoints and can reveal missing combinations.",
      "Create bins for read/write and burst length, then identify the cross combinations."
    ],
    [
      "Coverage exclusions and merging",
      "Exclusions should be justified, reviewed and documented; unreachable or irrelevant code should not be silently removed. Merging combines compatible coverage data from regression runs.",
      "Explain why exclusion rationale and consistent compile options matter when merging coverage."
    ],
    [
      "Regression strategy and closure",
      "A regression runs a controlled set of tests across seeds and configurations. Closure requires reviewing failures, coverage holes, exclusions and requirement traceability.",
      "Define smoke, nightly and sign-off regression tiers for a small IP."
    ]
  ],
  "soc": [
    [
      "APB and AHB fundamentals",
      "APB uses setup and access phases with select and enable control. AHB uses address/control and data phases with pipelined transfers and response signaling.",
      "Draw a legal APB write with one or more wait states and identify when transfer completes."
    ],
    [
      "AXI channels and handshake",
      "AXI has independent read address, read data, write address, write data and write response channels. A transfer occurs when VALID and READY are both high at a clock edge.",
      "Explain why VALID must remain asserted with stable payload until a handshake occurs."
    ],
    [
      "PCIe transaction overview",
      "The transaction layer forms TLPs for memory, I/O and configuration requests and completions. The data link layer provides reliable link-level delivery; the physical layer handles signaling and link training.",
      "Classify a memory read request and its completion at a high level."
    ],
    [
      "Memory and DMA verification",
      "Memory and DMA verification checks address ranges, alignment, burst boundaries, data integrity, ordering, permissions and error handling.",
      "Plan tests for unaligned requests, boundary crossing, partial writes and DMA completion."
    ],
    [
      "Reset, interrupt and error scenarios",
      "SoC verification includes reset sequencing, interrupt generation/clearing, error responses, clock-domain interactions and integration-level sequencing.",
      "Create scenarios for reset during an outstanding transaction and for a masked versus unmasked interrupt."
    ]
  ]
};
