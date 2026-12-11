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
    "UVM overview and verification architecture",
    "Universal Verification Methodology (UVM) is a standardized class-library methodology built on SystemVerilog. It gives verification teams a common way to organize stimulus, drivers, monitors, checking and coverage. Instead of writing one large procedural testbench, the environment is divided into reusable objects and components. A test selects the scenario; sequences create transactions; sequencers arbitrate them; drivers convert transactions to pin activity; monitors reconstruct completed transfers; scoreboards compare actual behavior with predicted behavior; coverage collectors measure whether planned scenarios occurred. UVM improves reuse across tests, blocks and projects, but it does not automatically verify a design: the verification plan, stimulus, checkers and coverage model still need to be designed carefully.",
    "A UVM testbench separates five responsibilities: (1) scenario selection in the test, (2) transaction generation in sequences, (3) pin-level activity in drivers, (4) passive sampling in monitors, and (5) correctness checking in scoreboards/assertions. Components extend uvm_component and participate in the testbench hierarchy and phase schedule. Objects extend uvm_object and represent data or reusable non-hierarchical behavior; sequence items and sequences are objects. This distinction matters because components are created with a parent and have phases, while objects are usually created by a component or sequence and do not appear as hierarchy nodes.",
    "Draw a block diagram for an APB testbench and label every UVM component.",
    "class apb_test extends uvm_test;\n  `uvm_component_utils(apb_test)\n  apb_env env;\n  function new(string name, uvm_component parent);\n    super.new(name,parent);\n  endfunction\n  function void build_phase(uvm_phase phase);\n    super.build_phase(phase);\n    env = apb_env::type_id::create(\"env\", this);\n  endfunction\nendclass"
  ],
  [
    "UVM testbench hierarchy and component creation",
    "The usual hierarchy is uvm_test_top → test → environment → agent(s) → sequencer, driver and monitor, with scoreboard and coverage components commonly placed under the environment. The test is selected at simulation start, often with +UVM_TESTNAME. Each child component is created with type_id::create(name, parent), which registers it under its parent and allows factory overrides. The top-level SystemVerilog module instantiates the DUT and interface, places the virtual interface into uvm_config_db, and calls run_test(). Keep protocol-specific logic inside the agent and reusable checking at environment level.",
    "uvm_test_top is the root test instance. Components have names and parent handles; objects such as sequence items do not occupy component hierarchy.",
    "Create test, environment, agent, sequencer, driver and monitor hierarchy for a UART.",
    "class uart_env extends uvm_env;\n  `uvm_component_utils(uart_env)\n  uart_agent agent;\n  function void build_phase(uvm_phase phase);\n    super.build_phase(phase);\n    agent = uart_agent::type_id::create(\"agent\", this);\n  endfunction\nendclass"
  ],
  [
    "UVM phases: build, connect, end_of_elaboration",
    "UVM phases organize testbench construction. build_phase creates components and retrieves configuration; connect_phase connects TLM ports and exports; end_of_elaboration_phase can check topology.",
    "Build is top-down; connect is bottom-up. Do not create components in run_phase. Use phase callbacks for their intended purpose.",
    "Explain where you create a monitor, connect its analysis port and print topology.",
    "function void connect_phase(uvm_phase phase);\n  super.connect_phase(phase);\n  agent.mon.ap.connect(sb.analysis_export);\nendfunction"
  ],
  [
    "UVM run-time phases and objections",
    "run_phase and runtime subphases execute time-consuming stimulus and checking. Objections keep a phase alive while activity is in progress.",
    "Raise an objection before starting finite test activity and drop it after completion. Avoid forgotten objections that hang simulation.",
    "Write a test run_phase that starts a sequence and cleanly ends the phase.",
    "task run_phase(uvm_phase phase);\n  phase.raise_objection(this);\n  seq.start(env.agent.seqr);\n  phase.drop_objection(this);\nendtask"
  ],
  [
    "UVM sequence item and transaction modeling",
    "A sequence item is the transaction-level data object exchanged between a sequence, sequencer and driver. For an APB transfer it may contain address, direction, write data, read data, byte enables and response status. Declare fields as rand when stimulus should randomize them, then constrain legal protocol combinations (for example, aligned addresses or legal burst lengths). Register the class with the factory using `uvm_object_utils or the field automation macros. Keep transaction intent independent of pin timing: the driver decides when setup/access signals change, while the item describes what transfer is requested.",
    "Register fields with field macros when useful; implement constraints and a useful do_print or convert2string for debug.",
    "Create an APB item with address, data, write/read control and a constraint for word alignment.",
    "class apb_item extends uvm_sequence_item;\n  rand bit [31:0] addr, data;\n  rand bit write;\n  constraint aligned_c { addr[1:0] == 0; }\n  `uvm_object_utils_begin(apb_item)\n    `uvm_field_int(addr, UVM_ALL_ON)\n    `uvm_field_int(data, UVM_ALL_ON)\n    `uvm_field_int(write, UVM_ALL_ON)\n  `uvm_object_utils_end\n  function new(string name=\"apb_item\"); super.new(name); endfunction\nendclass"
  ],
  [
    "Sequence basics: start_item and finish_item",
    "A sequence is a reusable scenario that creates one or more sequence items. Its body() task defines the order and relationship of transactions. The common explicit flow is: create the item, call start_item(req) to request sequencer arbitration, randomize or assign fields after grant, then call finish_item(req) to send it to the driver. The sequence does not directly toggle DUT pins. This separation lets the same sequence run on different compatible agents and lets tests combine sequences into larger scenarios. Check the return value of randomize() so an unsatisfiable constraint set does not silently create invalid stimulus.",
    "A sequence is a uvm_sequence object, not a component. Use `uvm_do macros only when their behavior is understood; explicit calls aid debug.",
    "Write a sequence that sends one write followed by one read.",
    "task body();\n  apb_item req;\n  req = apb_item::type_id::create(\"req\");\n  start_item(req);\n  assert(req.randomize() with { write == 1; });\n  finish_item(req);\nendtask"
  ],
  [
    "Sequencer-driver handshake and get_next_item",
    "The sequencer is the traffic controller between one or more sequences and a driver. When several sequences request an item, the sequencer applies its arbitration policy and grants one request. In the pull model, the driver calls get_next_item(req), performs the bus transfer, and calls item_done() exactly once for that item. The item_done call completes the handshake and allows the sequence to continue. If it is omitted, the sequence may remain blocked and the driver may not receive the next item. Never call get_next_item again while a previous item is still outstanding.",
    "get_next_item/ item_done is a pull handshake. Do not call get_next_item again before completing the previous item.",
    "Describe what happens if item_done is omitted and how it affects subsequent sequence items.",
    "task run_phase(uvm_phase phase);\n  forever begin\n    seq_item_port.get_next_item(req);\n    drive_transfer(req);\n    seq_item_port.item_done();\n  end\nendtask"
  ],
  [
    "Driver architecture and virtual interface",
    "The driver is an active component that converts a transaction into signal-level activity. It obtains a virtual interface from configuration, waits for reset release, receives items from the sequencer, drives protocol phases using the interface clocking block, waits for completion/ready, and reports the item as done. Keep timing and pin ownership here—not inside the sequence. A robust driver also handles reset during an active transfer, protocol wait states, response information and clean shutdown. The driver should not predict expected data; that belongs in the reference model or scoreboard.",
    "Keep protocol driving in the driver; avoid putting DUT pin toggling inside sequences. Obtain the virtual interface through configuration.",
    "Implement an APB write driver task with setup and access phases.",
    "task drive_transfer(apb_item tr);\n  vif.cb.sel <= 1;\n  vif.cb.enable <= 0;\n  vif.cb.addr <= tr.addr;\n  vif.cb.wdata <= tr.data;\n  @(vif.cb);\n  vif.cb.enable <= 1;\n  do @(vif.cb); while (!vif.cb.ready);\n  vif.cb.sel <= 0;\n  vif.cb.enable <= 0;\nendtask"
  ],
  [
    "Monitor architecture and transaction reconstruction",
    "A monitor never drives DUT pins. It samples interface signals at a well-defined clocking event, recognizes protocol handshakes, and reconstructs a transaction only when the specification says a transfer has occurred. For a ready/valid interface, a transfer normally occurs on a clock edge where valid and ready are both high. The monitor copies the sampled address, control, data and response into a transaction object, then broadcasts it through an analysis_port. Monitors are commonly kept active even when an agent is configured as passive, because passive agents still need to observe traffic.",
    "Monitor should not drive DUT signals. Sample at a race-free clocking event and publish only protocol-defined transfers.",
    "Write monitor pseudocode for capturing an APB transfer when select, enable and ready are high.",
    "if (vif.mon_cb.sel && vif.mon_cb.enable && vif.mon_cb.ready) begin\n  apb_item tr = apb_item::type_id::create(\"tr\");\n  tr.addr  = vif.mon_cb.addr;\n  tr.write = vif.mon_cb.write;\n  tr.data  = vif.mon_cb.write ? vif.mon_cb.wdata : vif.mon_cb.rdata;\n  ap.write(tr);\nend"
  ],
  [
    "Agent: active and passive configurations",
    "An agent is a reusable container for one protocol interface. In UVM_ACTIVE mode it typically creates a sequencer, driver and monitor and connects the sequencer to the driver's seq_item_port. In UVM_PASSIVE mode it creates only the monitor, allowing a subsystem environment to observe traffic without driving it. The mode is usually controlled by an agent configuration object or uvm_config_db. This active/passive switch makes the same agent reusable at block level (active stimulus) and SoC level (passive observation).",
    "Use is_active configuration to reuse the same agent for system-level observation and block-level stimulus. A passive agent normally has no driver or sequencer.",
    "Configure one AXI agent as active and a second interface agent as passive.",
    "if (get_is_active() == UVM_ACTIVE) begin\n  seqr = uvm_sequencer#(axi_item)::type_id::create(\"seqr\", this);\n  drv  = axi_driver::type_id::create(\"drv\", this);\nend\nmon = axi_monitor::type_id::create(\"mon\", this);"
  ],
  [
    "Environment and test classes",
    "The environment (uvm_env) is the integration layer for reusable verification components. Its build_phase creates agents, scoreboards, coverage subscribers, predictors and optional virtual sequencers. Its connect_phase wires analysis ports, exports, FIFOs and sequencer handles. The environment should describe the structure of the verification system, not a single test scenario. A smoke test, error test and random test can all reuse the same environment while selecting different sequences and configuration settings.",
    "Keep reusable infrastructure in env/agent classes and scenario-specific intent in tests/sequences.",
    "Create a test that configures an agent and starts a directed sequence.",
    "class smoke_test extends base_test;\n  `uvm_component_utils(smoke_test)\n  task run_phase(uvm_phase phase);\n    phase.raise_objection(this);\n    basic_seq.start(env.apb_agent.seqr);\n    phase.drop_objection(this);\n  endtask\nendclass"
  ],
  [
    "TLM connections: ports, exports and imps",
    "Transaction-Level Modeling (TLM) connects components through typed interfaces instead of direct hierarchical calls. A port is the initiating side of a connection, an export forwards an interface, and an imp provides the implementation. Connections are normally made in connect_phase after components have been created. For example, a monitor's uvm_analysis_port can connect to a scoreboard's uvm_analysis_imp. The transaction type on both sides must match. TLM makes components easier to replace, reuse and connect to multiple subscribers.",
    "Use matching transaction types and connect ports in connect_phase. Analysis ports broadcast; blocking put/get ports have different flow control.",
    "Trace a monitor analysis port connection to a scoreboard write implementation.",
    "uvm_analysis_imp#(apb_item, apb_scoreboard) analysis_export;\nfunction void write(apb_item tr);\n  observed_q.push_back(tr);\nendfunction"
  ],
  [
    "Analysis ports and subscribers",
    "An analysis_port broadcasts a transaction to zero or more subscribers, commonly a scoreboard and coverage collector. The write method is a function and must not consume simulation time.",
    "Clone or copy transactions if subscribers need to retain data that may later be modified. Analysis communication is non-blocking broadcast.",
    "Connect one monitor to both scoreboard and coverage subscriber.",
    "mon.ap.connect(sb.analysis_export);\nmon.ap.connect(cov.analysis_export);"
  ],
  [
    "Scoreboard and reference model",
    "A scoreboard is the self-checking center of a verification environment. It receives observed transactions from monitors and compares them with expected transactions or values. Expected behavior may come from a reference model, a predictor, a transaction-level memory model, or a precomputed test vector. For in-order protocols, queues are often sufficient: enqueue expected results and compare them with responses in order. For out-of-order protocols, use IDs/tags and associative storage. Report missing, unexpected, duplicate and mismatched responses with enough context to reproduce the failure. Do not compare transactions merely because they arrived close together; define the protocol's matching rule.",
    "Define matching rules for in-order and out-of-order protocols. Report mismatches with transaction context and avoid comparing unrelated transactions.",
    "Build an in-order FIFO scoreboard with expected and actual queues.",
    "function void write_actual(apb_item tr);\n  if (expected_q.size() == 0)\n    `uvm_error(\"SB\", \"Unexpected response\")\n  else if (tr.data !== expected_q.pop_front())\n    `uvm_error(\"SB\", \"Data mismatch\")\nendfunction"
  ],
  [
    "Functional coverage in UVM",
    "Functional coverage answers: have the important features and combinations from the verification plan actually occurred? A UVM coverage subscriber commonly implements write(transaction) and samples a covergroup after a completed transaction is observed. Useful coverpoints include operation type, address region, burst length, response status, privilege, alignment and boundary conditions. Cross coverage checks combinations such as read/write × response type. Avoid sampling only generated intent if the DUT may reject or transform the request; sample the behavior that the requirement says must be covered. Coverage complements scoreboards and assertions—it does not prove correctness by itself.",
    "Sample after a meaningful transaction completes. Cover operation type, address regions, response status, burst sizes and relevant crosses.",
    "Create bins for read/write and response status, then cross them.",
    "covergroup apb_cg with function sample(bit wr, bit err);\n  cp_wr: coverpoint wr;\n  cp_err: coverpoint err;\n  wr_err: cross cp_wr, cp_err;\nendgroup"
  ],
  [
    "Factory registration and type overrides",
    "The UVM factory decouples the requested class type from the implementation actually created. Register factory-controlled classes with the appropriate utility macro and construct them with type_id::create rather than new. A type override replaces every factory creation of a base type within its scope; an instance override replaces only creations matching a specified instance path. Apply overrides before the target component/object is created, usually in the test's build_phase. Factory overrides are useful for substituting a protocol driver, monitor or sequence item for error injection without editing the reusable environment.",
    "Use factory creation methods instead of new for factory-controlled types. Overrides must be set before the target object is created.",
    "Override a base driver with an error-injection driver for one agent instance.",
    "axi_driver::type_id::set_inst_override(\n  error_axi_driver::get_type(),\n  \"uvm_test_top.env.agent.drv\");"
  ],
  [
    "uvm_config_db: setting and getting configuration",
    "uvm_config_db is a typed configuration mechanism for passing settings down the component hierarchy. A top module commonly calls set() to publish a virtual interface before run_test(); a driver or monitor calls get() in build_phase to retrieve it. The type parameter must match exactly, and the instance path/field name must match the set operation. Prefer a configuration object when an agent has several related settings (active/passive mode, timeout, protocol options) rather than scattering many individual fields. Always check the return value of get() and issue a uvm_fatal when a required interface is missing.",
    "Set configuration before the component retrieves it. Use matching field names, types and scope; check get() return status.",
    "Set a virtual interface from the top module and retrieve it in the driver.",
    "// top module\nuvm_config_db#(virtual apb_if)::set(null,\n  \"uvm_test_top.env.agent*\", \"vif\", apb_if_inst);\n// driver build_phase\nif (!uvm_config_db#(virtual apb_if)::get(this,\"\",\"vif\",vif))\n  `uvm_fatal(\"NOVIF\", \"APB virtual interface not set\")"
  ],
  [
    "Virtual interfaces, clocking blocks and modports",
    "A virtual interface lets class-based components access a static interface instance. Clocking blocks define sampling/driving skews; modports constrain signal directions.",
    "Use a clocking block to reduce race conditions between testbench and DUT. Keep interface signal ownership clear.",
    "Add driver and monitor clocking blocks to a ready/valid interface.",
    "interface bus_if(input logic clk);\n  logic valid, ready;\n  logic [31:0] data;\n  clocking drv_cb @(posedge clk);\n    output valid, data; input ready;\n  endclocking\n  clocking mon_cb @(posedge clk);\n    input valid, ready, data;\n  endclocking\nendinterface"
  ],
  [
    "Sequence layering and virtual sequences",
    "Layered sequences reuse lower-level protocol sequences. A virtual sequence coordinates multiple sequencers and can generate system-level scenarios across agents.",
    "A virtual sequencer commonly holds handles to sub-sequencers; a virtual sequence starts child sequences on those sequencers.",
    "Coordinate an APB configuration sequence and an AXI data sequence from one virtual sequence.",
    "task body();\n  fork\n    apb_cfg_seq.start(p_sequencer.apb_seqr);\n    axi_traffic_seq.start(p_sequencer.axi_seqr);\n  join\nendtask"
  ],
  [
    "Sequence arbitration, locks and grab",
    "A sequencer arbitrates requests from competing sequences. Locks and grabs temporarily reserve a sequencer for a sequence, affecting arbitration.",
    "Use locks sparingly; a sequence that fails to unlock can block other traffic. Understand priority and default arbitration behavior.",
    "Describe a scenario where a reset sequence must temporarily take control of a bus sequencer.",
    "task body();\n  lock(m_sequencer);\n  reset_seq.start(m_sequencer);\n  unlock(m_sequencer);\nendtask"
  ],
  [
    "Callbacks and reusable behavior extensions",
    "UVM callbacks provide controlled extension points without modifying a reusable component. They are useful for injecting behavior such as delays or errors.",
    "Register callback types and invoke callback hooks at well-defined points. Prefer factory overrides when replacing a whole component.",
    "Add a callback that occasionally inserts a wait state before a transfer.",
    "// Conceptual callback hook\n`uvm_do_callbacks(axi_driver, axi_driver_cb,\n                 pre_drive(this, req));"
  ],
  [
    "TLM FIFO and communication patterns",
    "uvm_tlm_fifo buffers transactions between producers and consumers. It decouples timing and provides blocking or non-blocking get/put operations.",
    "Choose FIFO depth intentionally and understand backpressure. Analysis FIFO is useful for buffering analysis-port broadcasts.",
    "Connect a monitor analysis port to an analysis FIFO and consume items in a scoreboard.",
    "uvm_tlm_analysis_fifo#(apb_item) mon_fifo;\nfunction void connect_phase(uvm_phase phase);\n  mon.ap.connect(mon_fifo.analysis_export);\nendfunction"
  ],
  [
    "UVM reporting and verbosity",
    "UVM reporting macros provide severity, ID and message controls. Verbosity filters informational messages; errors and fatals communicate failures.",
    "Use stable report IDs and include address/data/sequence context. Avoid excessive high-verbosity logs in normal regression.",
    "Add an informational message for a transaction and an error for a mismatch.",
    "`uvm_info(\"APB_DRV\", $sformatf(\"WRITE addr=%08h data=%08h\", tr.addr, tr.data), UVM_MEDIUM)\n`uvm_error(\"APB_SB\", \"Read data mismatch\")"
  ],
  [
    "UVM objections, drain time and phase completion",
    "Objections coordinate phase lifetime. Drain time can allow in-flight activity to finish after the last objection is dropped; phase completion should be deterministic.",
    "Raise/drop objections in balanced pairs. Avoid arbitrary delays as a substitute for protocol completion or clean end-of-test criteria.",
    "Explain how outstanding responses should be drained before dropping the final objection.",
    "phase.raise_objection(this);\nseq.start(env.agent.seqr);\nwait(env.sb.outstanding_count == 0);\nphase.drop_objection(this);"
  ],
  [
    "Register Abstraction Layer: register model",
    "UVM RAL models registers, fields, access policies, reset values and address maps. It enables reusable register sequences independent of bus details.",
    "Model field widths, access policies and reset values accurately. Build maps with correct offsets, bus width and endianness.",
    "Define a 32-bit control register with enable and mode fields.",
    "class ctrl_reg extends uvm_reg;\n  rand uvm_reg_field enable;\n  rand uvm_reg_field mode;\n  `uvm_object_utils(ctrl_reg)\n  function new(string name=\"ctrl_reg\");\n    super.new(name,32,UVM_NO_COVERAGE);\n  endfunction\nendclass"
  ],
  [
    "RAL frontdoor, backdoor and adapter",
    "Frontdoor accesses use the bus protocol through a map and adapter. Backdoor accesses use HDL paths or other direct mechanisms and bypass bus behavior.",
    "Frontdoor tests the register interface; backdoor is useful for initialization and checking internal state when supported. Adapter translates between bus items and uvm_reg_bus_op.",
    "Explain why a frontdoor write and backdoor peek test different things.",
    "class apb_reg_adapter extends uvm_reg_adapter;\n  function uvm_sequence_item reg2bus(const ref uvm_reg_bus_op rw);\n    apb_item t = apb_item::type_id::create(\"t\");\n    t.addr=rw.addr; t.data=rw.data; t.write=(rw.kind==UVM_WRITE);\n    return t;\n  endfunction\nendclass"
  ],
  [
    "RAL predictor, mirror and auto-predict",
    "The predictor converts observed bus transactions into register-model updates. The mirror stores the model's expected value; prediction updates it based on accesses or explicit calls.",
    "Connect monitor traffic to the predictor and configure auto-predict consistently. A mirror mismatch can reveal DUT or model errors.",
    "Describe the data flow from bus monitor to predictor to register mirror.",
    "reg_predictor.map = regmodel.default_map;\nreg_predictor.adapter = adapter;\nbus_mon.ap.connect(reg_predictor.bus_in);"
  ],
  [
    "Register sequences and reset tests",
    "RAL sequences exercise reset values, bit-bash behavior, access policies, read/write behavior and register field combinations.",
    "Exclude volatile, clear-on-read or side-effect fields from inappropriate generic tests. Verify reserved bits and write-one-to-clear semantics explicitly.",
    "Create a register test plan for reset, RW, RO and W1C fields.",
    "regmodel.reset();\nregmodel.ctrl.enable.write(status, 1'b1);\nregmodel.ctrl.enable.read(status, value);\nif (value != 1) `uvm_error(\"RAL\", \"Enable bit did not retain write\")"
  ],
  [
    "UVM events, barriers and synchronization",
    "UVM events and barriers coordinate independent processes. They can synchronize sequences or components without relying on fixed delays.",
    "Prefer event-based synchronization tied to real completion conditions. Document which process triggers and waits on each event.",
    "Synchronize a data sequence with a configuration-complete event.",
    "uvm_event cfg_done = new(\"cfg_done\");\n// producer\ncfg_done.trigger();\n// consumer\ncfg_done.wait_trigger();"
  ],
  [
    "UVM debugging, topology and common failures",
    "Common UVM issues include missing virtual interfaces, incorrect config_db paths, unconnected TLM ports, factory overrides set too late, sequence deadlocks and objection leaks.",
    "Use print_topology, report IDs, transaction recording and focused verbosity. Check the first failure and the relevant hierarchy path.",
    "Prepare a debug checklist for a driver that never receives a sequence item.",
    "initial begin\n  // In a test or debug phase:\n  uvm_top.print_topology();\nend"
  ],
  [
    "UVM test planning, regression and coverage closure",
    "A UVM regression combines directed, constrained-random, error and reset scenarios across seeds and configurations. Closure ties requirements to tests, assertions, scoreboards and coverage.",
    "Track test intent, seed, configuration, failures, functional coverage and justified exclusions. Reproduce failures with the same seed and configuration.",
    "Write smoke, nightly and sign-off tiers for an APB/AXI subsystem.",
    "// Example regression intent\n// smoke: reset + basic read/write\n// nightly: random traffic + errors + multiple seeds\n// sign-off: requirement coverage + assertions + reviewed exclusions"
  ],
  [
    "Factory deep dive and field automation",
    "Factory registration lets UVM substitute implementations at runtime. Field automation supports common object operations such as copy, compare, print and pack.",
    "Use type_id::create for factory-managed objects. Set overrides before creation and inspect factory paths when an override fails.",
    "Override one agent's base packet with an error packet and compare two transaction objects.",
    "class pkt extends uvm_sequence_item;\n  rand bit [7:0] addr;\n  `uvm_object_utils_begin(pkt)\n    `uvm_field_int(addr, UVM_ALL_ON)\n  `uvm_object_utils_end\n  function new(string name=\"pkt\"); super.new(name); endfunction\nendclass\n// pkt_b.copy(pkt_a);\n// if (!pkt_a.compare(pkt_b)) `uvm_error(\"CMP\",\"Mismatch\")"
  ],
  [
    "Sequence responses, macros and default sequences",
    "Sequences can receive driver responses. Macros shorten common sequence operations, while explicit item creation and start_item/finish_item improve debug visibility.",
    "Use set_id_info(req) to route a response. Understand `uvm_do and `uvm_do_with before using them in complex flows.",
    "Return a response status from a driver and retrieve it in the sequence.",
    "rsp = apb_rsp::type_id::create(\"rsp\");\nrsp.set_id_info(req);\nrsp.status = APB_OK;\nseq_item_port.put_response(rsp);\n// Sequence side: get_response(rsp);"
  ],
  [
    "Sequence libraries and virtual sequence coordination",
    "Sequence libraries provide reusable traffic collections. Virtual sequences coordinate child sequences on multiple sequencers for subsystem scenarios.",
    "Define selection mode and iteration count intentionally. Keep protocol-specific sequences on their own sequencers.",
    "Run APB configuration and AXI data sequences concurrently from one virtual sequence.",
    "task body();\n  fork\n    apb_cfg_seq.start(p_sequencer.apb_seqr);\n    axi_data_seq.start(p_sequencer.axi_seqr);\n  join\nendtask"
  ],
  [
    "Advanced UVM phases and configuration objects",
    "Phase callbacks, phase jumping and typed configuration objects support specialized environments. Configuration objects group settings such as active/passive mode and timeouts.",
    "Use phases for their intended purpose. Validate configuration in build_phase; do not force phase jumps to hide unfinished work.",
    "Create an agent configuration object and retrieve it during build_phase.",
    "class apb_agent_cfg extends uvm_object;\n  `uvm_object_utils(apb_agent_cfg)\n  uvm_active_passive_enum is_active = UVM_ACTIVE;\n  int unsigned timeout_cycles = 50;\n  function new(string name=\"cfg\"); super.new(name); endfunction\nendclass"
  ],
  [
    "TLM 1.0 blocking and nonblocking interfaces",
    "TLM put/get/peek interfaces support transaction communication. Blocking methods may wait; try_put/try_get return immediately with success or failure.",
    "Choose interfaces based on timing and backpressure. Match transaction types and connect ports in connect_phase.",
    "Use try_get to consume a transaction only when one is available.",
    "if (fifo.try_get(tr))\n  process_transaction(tr);\nelse\n  `uvm_info(\"FIFO\",\"No item available\",UVM_LOW)"
  ],
  [
    "Analysis FIFO and scalable scoreboard connections",
    "Analysis ports broadcast transactions. Analysis FIFOs buffer them so a scoreboard can consume requests and responses independently of monitor timing.",
    "Connect analysis_port to analysis_export. Use separate streams for request and response observations.",
    "Connect two monitor streams to independent scoreboard FIFOs.",
    "uvm_tlm_analysis_fifo #(apb_item) req_fifo, rsp_fifo;\nfunction void connect_phase(uvm_phase phase);\n  mon.req_ap.connect(req_fifo.analysis_export);\n  mon.rsp_ap.connect(rsp_fifo.analysis_export);\nendfunction"
  ],
  [
    "Out-of-order scoreboard and transaction ID matching",
    "In-order scoreboards compare queue heads. Out-of-order protocols require matching by IDs/tags and handling of unexpected, missing or duplicate responses.",
    "Use associative arrays keyed by ID. Add timeout and cleanup rules; never silently discard unmatched transactions.",
    "Predict a response and store it by transaction ID until the matching response arrives.",
    "bit [31:0] expected_by_id[int unsigned];\nexpected_by_id[req.id] = predict(req);\nif (!expected_by_id.exists(rsp.id))\n  `uvm_error(\"SB\",\"Unexpected response ID\")\nelse if (expected_by_id[rsp.id] !== rsp.data)\n  `uvm_error(\"SB\",\"Data mismatch\")\nelse expected_by_id.delete(rsp.id);"
  ],
  [
    "Predictor and scoreboard separation",
    "A predictor calculates expected behavior from accepted input transactions. A scoreboard handles matching, comparison and error reporting.",
    "Keep prediction independent from DUT outputs. Define when state updates: request acceptance, response completion or specified side effect.",
    "Implement byte-enable-aware write prediction for a 32-bit register.",
    "function bit [31:0] predict_write(bit [31:0] oldv, wdata, bit [3:0] strb);\n  bit [31:0] v = oldv;\n  for (int i=0;i<4;i++) if (strb[i]) v[i*8+:8] = wdata[i*8+:8];\n  return v;\nendfunction"
  ],
  [
    "RAL model hierarchy, access policies and maps",
    "RAL contains blocks, registers, fields and address maps. Fields define bit positions, widths, reset values and access policies such as RW, RO and W1C.",
    "Check offsets, widths, byte addressing, endianness and reset values. Do not run generic bit-bash tests blindly on volatile or side-effect fields.",
    "Create a register map and add a control register at offset 0x10.",
    "default_map = create_map(\"default_map\", 'h0, 4, UVM_LITTLE_ENDIAN);\ndefault_map.add_reg(ctrl_reg, 'h10, \"RW\");"
  ],
  [
    "RAL frontdoor, backdoor, adapter and predictor",
    "Frontdoor accesses use the bus and verify the register interface. Backdoor accesses use HDL paths and bypass bus behavior. Adapters translate bus items; predictors update the mirror.",
    "Configure either auto-predict or monitor-driven prediction consistently. Confirm HDL paths and exclude unsuitable fields from generic tests.",
    "Trace bus monitor to predictor to mirror and compare frontdoor read with backdoor peek.",
    "reg_predictor.map = regmodel.default_map;\nreg_predictor.adapter = adapter;\nbus_mon.ap.connect(reg_predictor.bus_in);\n// Backdoor check:\nregmodel.ctrl.peek(status, value);"
  ],
  [
    "RAL sequences, reset and side-effect testing",
    "Register sequences test reset values, bit-bash behavior, access permissions and field combinations. Side effects such as clear-on-read and write-one-to-clear need custom expectations.",
    "Review each generated operation against the specification. Document exclusions for volatile, reserved and side-effect fields.",
    "Write a register test plan for RW, RO, W1C and clear-on-read fields.",
    "uvm_reg_hw_reset_seq rs;\nrs = uvm_reg_hw_reset_seq::type_id::create(\"rs\");\nrs.model = regmodel;\nrs.start(null);"
  ],
  [
    "Callbacks, events, reporting and debug",
    "Callbacks add behavior at explicit hook points; factory overrides replace component types. UVM events/barriers synchronize processes. Reporting and topology tools help diagnose failures.",
    "Use callbacks for optional behavior changes and overrides for replacement implementations. Debug missing item_done, config_db path errors, unconnected ports and objection leaks.",
    "Print topology and synchronize a traffic sequence after configuration completes.",
    "uvm_top.print_topology();\nuvm_event cfg_done = new(\"cfg_done\");\n// Producer: cfg_done.trigger();\n// Consumer: cfg_done.wait_trigger();"
  ],
  [
    "Regression, performance and UVM sign-off",
    "A robust regression includes smoke, directed, constrained-random, reset, error and stress scenarios. Sign-off connects requirements to tests, assertions, coverage and reviewed exclusions.",
    "Record seed, test, configuration, source revision, simulator options and result. Reduce excessive logging in large regressions and preserve failing seeds.",
    "Define smoke, nightly and sign-off suites for an APB/AXI block.",
    "// smoke: reset + basic read/write\n// nightly: random traffic + errors + multiple seeds\n// sign-off: requirement coverage + assertions + reviewed exclusions"
  ],
  [
    "UVM block-level and integration-level reuse",
    "At block level, an environment usually contains the agents needed to exercise the DUT's exposed interfaces, plus checking and coverage components. At subsystem level, those block environments can be reused inside a larger environment. Interfaces that are no longer externally driven should be configured as passive or omitted, while the remaining top-level interfaces continue to generate traffic. This is vertical reuse: preserve the verified block-level infrastructure and adapt its configuration to the integration boundary.",
    "Keep the same protocol agent reusable. Change its configuration and connectivity at integration level rather than duplicating its protocol implementation.",
    "For a peripheral subsystem with APB and SPI blocks, identify which agents remain active and which become passive.",
    "// Block level: APB and SPI agents active\n// Subsystem level: internal SPI agent passive; external APB agent active"
  ],
  [
    "SystemVerilog package organization for UVM",
    "A protocol agent's related classes are commonly grouped in a SystemVerilog package: sequence items, sequences, driver, monitor, sequencer, configuration and agent. The environment package imports the agent package, and the test package imports the environment package. This creates clear namespaces and compile dependencies, and helps the same agent be reused by multiple environments.",
    "Keep package dependencies acyclic and compile lower-level protocol packages before env and test packages.",
    "Sketch package dependencies for an APB agent, APB environment and APB test.",
    "package apb_agent_pkg; import uvm_pkg::*; `include \"uvm_macros.svh\"; // item, driver, monitor, sequencer, agent endpackage"
  ],
  [
    "DUT interface connection and virtual-interface setup",
    "The static top module instantiates the DUT and SystemVerilog interfaces. Before run_test(), it places virtual-interface handles into configuration space. During build, the test retrieves those handles and assigns them to agent configuration objects; the driver and monitor then obtain the interface through that configuration. This keeps class-based components independent of static module hierarchy.",
    "Use a correctly typed virtual interface and check every config_db get() result. The cookbook emphasizes passing the handle through configuration objects instead of having each leaf component search global configuration space.",
    "Write the top-level set() and test-level get() flow for an APB interface.",
    "// top module\nuvm_config_db#(virtual apb_if)::set(null,\"uvm_test_top\",\"APB_vif\",APB);\n// test build_phase\nif (!uvm_config_db#(virtual apb_if)::get(this,\"\",\"APB_vif\",cfg.vif)) `uvm_fatal(\"NOVIF\",\"APB vif missing\")"
  ],
  [
    "Nested configuration objects and scalable setup",
    "A test can build configuration objects for the environment and each agent, configure their options, attach virtual interfaces, and then store the agent configurations inside the environment configuration. The environment passes each sub-configuration to its child agent. This nested or layered approach mirrors the component hierarchy and makes complex integration setups easier to manage.",
    "Keep configuration data in configuration objects; avoid scattering unrelated config_db keys throughout the hierarchy. Validate required handles before connecting components.",
    "Create an env_config containing apb_agent_config and spi_agent_config handles.",
    "class env_config extends uvm_object;\n  `uvm_object_utils(env_config)\n  apb_agent_config apb_cfg;\n  spi_agent_config spi_cfg;\n  function new(string name=\"env_config\"); super.new(name); endfunction\nendclass"
  ],
  [
    "Factory override strategy and reusable base tests",
    "The factory can substitute a requested base class with a derived implementation when an object or component is created. Set overrides before the target instance is constructed. A base test can centralize common environment construction and configuration, while derived tests override selected configuration methods or choose specialized sequences.",
    "Use type overrides for broad substitution and instance overrides when only a specific hierarchy path should change. Keep test-specific behavior out of reusable agents where possible.",
    "Use a derived error-injection driver in one test without editing the base environment.",
    "// Before creating the agent/driver:\nmy_driver::type_id::set_type_override(error_inject_driver::get_type());"
  ],
  [
    "Analysis connections and zero-time transaction broadcast",
    "A monitor publishes observed transaction objects through an analysis port. One producer can connect to multiple consumers, such as a scoreboard and coverage collector. When the monitor writes a transaction, each connected subscriber's write() method is called; this is a transaction-level broadcast and does not consume simulation time.",
    "Analysis communication is naturally one-to-many. Consumers should treat the published transaction as observed data and avoid modifying a shared object unexpectedly; clone when independent ownership is required.",
    "Connect one monitor to both a scoreboard and a coverage subscriber.",
    "mon.ap.connect(sb.analysis_export);\nmon.ap.connect(cov.analysis_export);"
  ],
  [
    "Predictor, scoreboard and metric analyzer roles",
    "A predictor calculates the response expected from the stimulus or observed inputs. A scoreboard compares predicted behavior with DUT-observed transactions. A metric analyzer or coverage component records whether meaningful scenarios and protocol features occurred. Keeping these responsibilities distinct makes failures easier to diagnose: prediction errors, DUT mismatches and coverage holes are different problems.",
    "Define the source of truth for expected data and decide which monitor streams feed each checker. Do not let coverage collection replace correctness checking.",
    "For a read transaction, show which component predicts data, which compares it, and which samples coverage.",
    "// monitor -> predictor -> expected queue\n// output monitor -> scoreboard comparison\n// monitor -> functional coverage subscriber"
  ],
  [
    "UVM end-of-test and objection control",
    "The testbench must know when stimulus and checking are complete. Objections allow components or sequences to keep a runtime phase alive while work is outstanding. Raise an objection before launching finite activity and drop it when the activity and any required checking are complete. An objection leak can prevent the simulation from ending; dropping too early can terminate the test before responses arrive.",
    "Track ownership of every raised objection. Account for outstanding bus responses and scoreboard drain before declaring completion.",
    "Write a finite test sequence that raises and drops the phase objection around its work.",
    "task run_phase(uvm_phase phase);\n  phase.raise_objection(this);\n  seq.start(env.agent.seqr);\n  wait(env.sb.outstanding == 0);\n  phase.drop_objection(this);\nendtask"
  ],
  [
    "Sequence arbitration, priority, lock and grab",
    "When multiple sequences request service from one sequencer, arbitration chooses which request is sent next. Priority can influence selection, while lock and grab mechanisms let a sequence reserve sequencer access for a critical multi-item operation. These mechanisms are useful for atomic protocol sequences, but excessive reservation can starve other sequences.",
    "Use arbitration deliberately. Release locks and grabs on every normal and error path, and avoid using them where ordinary sequencing is sufficient.",
    "Two sequences share an APB sequencer; decide when a configuration sequence should temporarily reserve it.",
    "// Conceptual flow:\n// config_seq: lock -> program related registers -> unlock\n// traffic_seq: waits for sequencer arbitration"
  ],
  [
    "Driver use models: unidirectional, bidirectional and pipelined",
    "A simple driver accepts a request, performs the bus operation and completes the item. A bidirectional driver may also return response information to the originating sequence. A pipelined driver must distinguish accepting a request from completing its response, because several transactions can be in flight. The driver architecture must match the protocol's acceptance and completion rules.",
    "For pipelined protocols, preserve transaction identity and do not call item_done at a point that falsely implies the bus response has completed if the chosen API model requires completion semantics.",
    "Compare a simple APB transfer with an AXI-like pipelined request/response flow.",
    "// Simple: get_next_item(req); drive(); item_done();\n// Pipelined: accept requests, track IDs, return responses when each completes"
  ],
  [
    "Sequence layering, virtual sequences and virtual sequencers",
    "Sequence layering lets a higher-level scenario reuse lower-level protocol sequences rather than directly creating every bus item. A virtual sequence coordinates activity on multiple sequencers, such as programming registers over APB while starting data movement on an AXI interface. A virtual sequencer holds handles to the real sequencers but does not itself drive pins.",
    "Use a virtual sequence for cross-interface coordination; keep protocol-specific transfers in reusable child sequences.",
    "Coordinate APB configuration and AXI traffic from one virtual sequence.",
    "task body();\n  apb_cfg_seq.start(p_sequencer.apb_sqr);\n  axi_dma_seq.start(p_sequencer.axi_sqr);\nendtask"
  ],
  [
    "Interrupt and signal-wait stimulus",
    "Some scenarios are driven by external events rather than a fixed transaction count. A sequence can wait for a signal or interrupt through a suitable virtual-interface-based mechanism or event notification, then continue with follow-up transactions. This is useful for interrupt service, ready/busy signaling and asynchronous completion flows.",
    "Avoid hard-coded delays when the specification defines an observable event. Include timeout handling so a missing interrupt does not hang the test forever.",
    "Write a sequence concept that waits for an interrupt and then reads a status register.",
    "// Wait for interrupt with a bounded timeout,\n// then issue a status-register read and check the cause."
  ],
  [
    "RAL model structure, maps, fields and unusual registers",
    "The register model represents hardware registers and fields at a higher abstraction than raw bus transfers. A block contains registers and maps; registers contain fields with access policies and reset values. Some registers have unusual behavior such as write-one-to-clear, read-clear or fields with side effects, so their access policy and prediction behavior must reflect the specification.",
    "Do not assume every register is ordinary read/write storage. Model access policy, reset value, volatile behavior and side effects from the register specification.",
    "Model a status register with a write-one-to-clear interrupt bit.",
    "// Example intent: status.interrupt_pending is W1C\n// Writing 1 clears the bit; writing 0 leaves it unchanged."
  ],
  [
    "RAL model coverage and memory stimulus",
    "A register model can support coverage of register/field access and configuration combinations. Memory stimulus can be generated through memory abstractions rather than manually constructing bus-level transfers. Coverage should answer whether required registers, fields, access modes and meaningful value combinations were exercised.",
    "Define which register accesses and configurations matter; avoid collecting huge, low-value cross products without a verification goal.",
    "Plan coverage for reset values, read/write access and key mode fields in a control register.",
    "// Cover: access kind x register region x mode\n// Add bins for reset, legal modes and documented reserved behavior"
  ],
  [
    "RAL built-in sequences and configuration",
    "The cookbook describes built-in register sequences for tasks such as checking reset values and exercising register/memory data paths. Register-model configuration can also represent a desired device mode and transfer those values into the DUT. Built-in sequences must be selectively disabled or adapted where register attributes or hardware side effects make generic tests inappropriate.",
    "Review each register's semantics before running generic RAL tests. Exclude or customize destructive, clear-on-read, write-only and side-effect registers as required by the design spec.",
    "Select suitable RAL tests for a normal control register and a read-clear status register.",
    "// Run reset and bit-bash style checks only where register semantics permit.\n// Exclude or customize read-clear / write-only fields."
  ],
  [
    "Co-emulation and split transactors",
    "The cookbook introduces testbench acceleration through co-emulation. A common architectural idea is to separate synthesizable signal-driving or sampling logic from class-based testbench code, using a defined transaction API between them. Split transactors allow high-level UVM stimulus to communicate with a hardware-side BFM while keeping protocol timing close to the emulated DUT.",
    "Plan the transaction boundary carefully: keep cycle-accurate work on the synthesizable side and high-level scenario generation/checking on the class-based side.",
    "Identify which parts of an APB agent are transaction-level and which parts must execute cycle-by-cycle.",
    "// UVM sequence -> transaction API -> synthesizable BFM -> DUT pins"
  ],
  [
    "UVM Connect and SystemC interoperability",
    "The cookbook includes UVM Connect as a way to connect SystemVerilog/UVM components with SystemC components. Interoperability requires agreed transaction types, conversion rules and connection APIs so that each side interprets fields and timing consistently.",
    "Define transaction mapping and ownership at the language boundary. Validate widths, signedness, enums and time units during conversion.",
    "Map a SystemVerilog bus transaction to an equivalent SystemC transaction record.",
    "// SV transaction {addr, write, data}\n// Convert to matching SystemC transaction fields"
  ],
  [
    "UVM Express: incremental testbench development",
    "The UVM Express section presents an incremental path from a DUT and basic BFM to tests, functional coverage and constrained-random stimulus. The key learning is to build verification capability in stages rather than attempting a fully featured environment immediately.",
    "Start with a working directed test, then add reusable BFM structure, checking, coverage and constrained randomization in controlled steps.",
    "List the minimum stages to turn a simple directed test into a reusable UVM-style environment.",
    "// DUT + BFM -> directed tests -> checker -> coverage -> constrained-random tests"
  ],
  [
    "UVM coding guidelines and common debug practice",
    "The cookbook's guidelines and debug sections emphasize consistency, clear component boundaries, useful reporting and disciplined naming. Use the UVM reporting system with appropriate verbosity, inspect component topology when construction or configuration is wrong, and record the test and configuration used for reproducibility.",
    "Treat warnings as actionable. For hangs, inspect objections and driver-sequencer handshakes; for missing stimulus, inspect sequence start and arbitration; for null handles, inspect configuration and build order.",
    "Create a debug checklist for a test that hangs after the first transaction.",
    "// Check: sequence started? grant received? driver got item?\n// item_done called? objection dropped? config handles valid?"
  ],
  [
    "UVM command-line controls and regression reproducibility",
    "UVM command-line processing supports selecting tests, controlling verbosity and supplying user-defined plusargs. A regression record should preserve the test name, seed, simulator options, configuration and source revision so a failure can be reproduced.",
    "Use a consistent naming convention for custom plusargs and avoid ambiguous or undocumented run controls.",
    "Write a run command that selects a test and sets medium verbosity.",
    "// simv +UVM_TESTNAME=apb_smoke_test +UVM_VERBOSITY=UVM_MEDIUM"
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
