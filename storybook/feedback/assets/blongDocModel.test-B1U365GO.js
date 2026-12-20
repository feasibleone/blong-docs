import { a as __toCommonJS, n as __esmMin, o as __toESM, r as __exportAll, t as __commonJSMin } from "./rolldown-runtime-DpEnGzO4.js";
import { b as require___vite_browser_external } from "./iframe-BarVNHJT.js";
import { r as init_blongDocModel, t as blongDocModel_default } from "./blongDocModel-BW0iB8HB.js";
// ../../common/temp/node_modules/.pnpm/async-hook-domain@4.0.1/node_modules/async-hook-domain/dist/mjs/index.js
var import___vite_browser_external$107, import___vite_browser_external$108, import___vite_browser_external$109, proc$3, debugAlways, debug$2, domains, unhandledRejectionMode, domainHook, activateDomains, deactivateDomains, originalProcessEmit, domainProcessEmit, domainErrorHandler, hookMethods, currentDomain, id, Domain;
function init_mjs() {
	return (init_mjs = __esmMin((() => {
		import___vite_browser_external$107 = require___vite_browser_external();
		import___vite_browser_external$108 = require___vite_browser_external();
		import___vite_browser_external$109 = require___vite_browser_external();
		proc$3 = typeof process === "object" && process ? process : {
			_handler: null,
			env: {},
			execArgv: [],
			/* c8 ignore start */
			hasUncaughtExceptionCaptureCallback: () => {
				return !!proc$3._handler;
			},
			setUncaughtExceptionCaptureCallback: (fn) => {
				const p = proc$3;
				p._handler = fn;
			},
			/* c8 ignore end */
			listeners: () => ({}),
			emit: () => false,
			once: () => proc$3,
			on: () => proc$3,
			removeListener: () => proc$3
		};
		debugAlways = (() => {
			return (...args) => (0, import___vite_browser_external$108.writeSync)(2, (0, import___vite_browser_external$109.format)(...args) + "\n");
		})();
		debug$2 = proc$3.env.ASYNC_HOOK_DOMAIN_DEBUG !== "1" ? () => {} : debugAlways;
		domains = /* @__PURE__ */ new Map();
		unhandledRejectionMode = (() => {
			let mode = "throw";
			for (let i = 0; i < proc$3.execArgv.length; i++) {
				const m = process.execArgv[i];
				if (m.startsWith("--unhandled-rejections=")) mode = m.substring(23);
				else if (m === "--unhandled-rejections") mode = proc$3.execArgv[i + 1];
			}
			return mode;
		})();
		domainHook = null;
		activateDomains = () => {
			if (!domainHook) {
				debug$2("ACTIVATE");
				domainHook = (0, import___vite_browser_external$107.createHook)(hookMethods);
				domainHook.enable();
				proc$3.on("uncaughtExceptionMonitor", domainErrorHandler);
				if (unhandledRejectionMode !== "strict") proc$3.emit = domainProcessEmit;
			}
		};
		deactivateDomains = () => {
			if (domainHook) {
				debug$2("DEACTIVATE");
				domainHook.disable();
				domainHook = null;
				proc$3.removeListener("uncaughtExceptionMonitor", domainErrorHandler);
				proc$3.emit = originalProcessEmit;
			}
		};
		originalProcessEmit = proc$3.emit;
		domainProcessEmit = (ev, ...args) => {
			if (ev !== "unhandledRejection" || proc$3.listeners("unhandledRejection").length) return originalProcessEmit.call(proc$3, ev, ...args);
			const er = args[0];
			return domainErrorHandler(er, "unhandledRejection", true);
		};
		domainErrorHandler = (er, ev, rejectionHandler = false) => {
			debug$2("AHD MAYBE HANDLE?", ev, er);
			if (proc$3.hasUncaughtExceptionCaptureCallback() || proc$3.listeners("uncaughtException").length > 0) {
				debug$2("OTHER HANDLER ALREADY SET");
				return false;
			}
			const domain = currentDomain();
			if (domain) {
				debug$2("HAVE DOMAIN");
				try {
					domain.onerror(er, ev);
				} catch (e) {
					debug$2("ONERROR THREW", e);
					domain.destroy();
					if (domainErrorHandler(e)) return true;
					throw e;
				}
				if (!rejectionHandler) {
					proc$3.setUncaughtExceptionCaptureCallback(() => {
						debug$2("UECC ONCE");
						proc$3.setUncaughtExceptionCaptureCallback(null);
					});
					if (unhandledRejectionMode === "strict") process.once("unhandledRejection", () => {});
				}
				return true;
			}
			return false;
		};
		hookMethods = {
			init(id, type, triggerId) {
				debug$2("INIT", id, type, triggerId);
				const current = domains.get(triggerId);
				if (current) {
					debug$2("INIT have current", current);
					current.ids.add(id);
					domains.set(id, current);
					debug$2("POST INIT", id, type, current);
				}
			},
			destroy(id) {
				const domain = domains.get(id);
				debug$2("DESTROY", id);
				if (!domain) return;
				domains.delete(id);
				domain.ids.delete(id);
				if (!domain.ids.size) domain.destroy();
			}
		};
		currentDomain = () => domains.get((0, import___vite_browser_external$107.executionAsyncId)());
		id = 1;
		Domain = class {
			eid;
			id;
			ids;
			onerror;
			parent;
			destroyed;
			constructor(onerror) {
				if (typeof onerror !== "function") {
					const er = /* @__PURE__ */ new TypeError("onerror must be a function");
					Error.captureStackTrace(er, this.constructor);
					throw er;
				}
				const eid = (0, import___vite_browser_external$107.executionAsyncId)();
				this.eid = eid;
				this.id = id++;
				this.ids = /* @__PURE__ */ new Set([eid]);
				this.onerror = onerror;
				this.parent = domains.get(eid);
				this.destroyed = false;
				domains.set(eid, this);
				debug$2("NEW DOMAIN", this.id, this.eid, this.ids);
				activateDomains();
			}
			destroy() {
				if (this.destroyed) return;
				debug$2("DESTROY DOMAIN", this.id, this.eid, this.ids);
				this.destroyed = true;
				let parent = this.parent;
				while (parent && parent.destroyed) parent = parent.parent;
				this.parent = parent;
				if (parent) for (const id of this.ids) {
					domains.set(id, parent);
					parent.ids.add(id);
				}
				else for (const id of this.ids) domains.delete(id);
				this.ids = /* @__PURE__ */ new Set();
				if (!domains.size) deactivateDomains();
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/minipass@7.1.3/node_modules/minipass/dist/esm/index.js
var import___vite_browser_external$104, import___vite_browser_external$105, import___vite_browser_external$106, proc$2, isStream, isReadable, isWritable, EOF$1, MAYBE_EMIT_END, EMITTED_END, EMITTING_END, EMITTED_ERROR, CLOSED, READ, FLUSH, FLUSHCHUNK, ENCODING, DECODER, FLOWING, PAUSED, RESUME, BUFFER, PIPES, BUFFERLENGTH, BUFFERPUSH, BUFFERSHIFT, OBJECTMODE, DESTROYED, ERROR, EMITDATA, EMITEND, EMITEND2, ASYNC, ABORT, ABORTED, SIGNAL, DATALISTENERS, DISCARDED, defer, nodefer, isEndish, isArrayBufferLike, isArrayBufferView, Pipe, PipeProxyErrors, isObjectModeOptions, isEncodingOptions, Minipass;
function init_esm() {
	return (init_esm = __esmMin((() => {
		import___vite_browser_external$104 = require___vite_browser_external();
		import___vite_browser_external$105 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$106 = require___vite_browser_external();
		proc$2 = typeof process === "object" && process ? process : {
			stdout: null,
			stderr: null
		};
		isStream = (s) => !!s && typeof s === "object" && (s instanceof Minipass || s instanceof import___vite_browser_external$105.default || isReadable(s) || isWritable(s));
		isReadable = (s) => !!s && typeof s === "object" && s instanceof import___vite_browser_external$104.EventEmitter && typeof s.pipe === "function" && s.pipe !== import___vite_browser_external$105.default.Writable.prototype.pipe;
		isWritable = (s) => !!s && typeof s === "object" && s instanceof import___vite_browser_external$104.EventEmitter && typeof s.write === "function" && typeof s.end === "function";
		EOF$1 = Symbol("EOF");
		MAYBE_EMIT_END = Symbol("maybeEmitEnd");
		EMITTED_END = Symbol("emittedEnd");
		EMITTING_END = Symbol("emittingEnd");
		EMITTED_ERROR = Symbol("emittedError");
		CLOSED = Symbol("closed");
		READ = Symbol("read");
		FLUSH = Symbol("flush");
		FLUSHCHUNK = Symbol("flushChunk");
		ENCODING = Symbol("encoding");
		DECODER = Symbol("decoder");
		FLOWING = Symbol("flowing");
		PAUSED = Symbol("paused");
		RESUME = Symbol("resume");
		BUFFER = Symbol("buffer");
		PIPES = Symbol("pipes");
		BUFFERLENGTH = Symbol("bufferLength");
		BUFFERPUSH = Symbol("bufferPush");
		BUFFERSHIFT = Symbol("bufferShift");
		OBJECTMODE = Symbol("objectMode");
		DESTROYED = Symbol("destroyed");
		ERROR = Symbol("error");
		EMITDATA = Symbol("emitData");
		EMITEND = Symbol("emitEnd");
		EMITEND2 = Symbol("emitEnd2");
		ASYNC = Symbol("async");
		ABORT = Symbol("abort");
		ABORTED = Symbol("aborted");
		SIGNAL = Symbol("signal");
		DATALISTENERS = Symbol("dataListeners");
		DISCARDED = Symbol("discarded");
		defer = (fn) => Promise.resolve().then(fn);
		nodefer = (fn) => fn();
		isEndish = (ev) => ev === "end" || ev === "finish" || ev === "prefinish";
		isArrayBufferLike = (b) => b instanceof ArrayBuffer || !!b && typeof b === "object" && b.constructor && b.constructor.name === "ArrayBuffer" && b.byteLength >= 0;
		isArrayBufferView = (b) => !Buffer.isBuffer(b) && ArrayBuffer.isView(b);
		Pipe = class {
			src;
			dest;
			opts;
			ondrain;
			constructor(src, dest, opts) {
				this.src = src;
				this.dest = dest;
				this.opts = opts;
				this.ondrain = () => src[RESUME]();
				this.dest.on("drain", this.ondrain);
			}
			unpipe() {
				this.dest.removeListener("drain", this.ondrain);
			}
			/* c8 ignore start */
			proxyErrors(_er) {}
			/* c8 ignore stop */
			end() {
				this.unpipe();
				if (this.opts.end) this.dest.end();
			}
		};
		PipeProxyErrors = class extends Pipe {
			unpipe() {
				this.src.removeListener("error", this.proxyErrors);
				super.unpipe();
			}
			constructor(src, dest, opts) {
				super(src, dest, opts);
				this.proxyErrors = (er) => this.dest.emit("error", er);
				src.on("error", this.proxyErrors);
			}
		};
		isObjectModeOptions = (o) => !!o.objectMode;
		isEncodingOptions = (o) => !o.objectMode && !!o.encoding && o.encoding !== "buffer";
		Minipass = class extends import___vite_browser_external$104.EventEmitter {
			[FLOWING] = false;
			[PAUSED] = false;
			[PIPES] = [];
			[BUFFER] = [];
			[OBJECTMODE];
			[ENCODING];
			[ASYNC];
			[DECODER];
			[EOF$1] = false;
			[EMITTED_END] = false;
			[EMITTING_END] = false;
			[CLOSED] = false;
			[EMITTED_ERROR] = null;
			[BUFFERLENGTH] = 0;
			[DESTROYED] = false;
			[SIGNAL];
			[ABORTED] = false;
			[DATALISTENERS] = 0;
			[DISCARDED] = false;
			/**
			* true if the stream can be written
			*/
			writable = true;
			/**
			* true if the stream can be read
			*/
			readable = true;
			/**
			* If `RType` is Buffer, then options do not need to be provided.
			* Otherwise, an options object must be provided to specify either
			* {@link Minipass.SharedOptions.objectMode} or
			* {@link Minipass.SharedOptions.encoding}, as appropriate.
			*/
			constructor(...args) {
				const options = args[0] || {};
				super();
				if (options.objectMode && typeof options.encoding === "string") throw new TypeError("Encoding and objectMode may not be used together");
				if (isObjectModeOptions(options)) {
					this[OBJECTMODE] = true;
					this[ENCODING] = null;
				} else if (isEncodingOptions(options)) {
					this[ENCODING] = options.encoding;
					this[OBJECTMODE] = false;
				} else {
					this[OBJECTMODE] = false;
					this[ENCODING] = null;
				}
				this[ASYNC] = !!options.async;
				this[DECODER] = this[ENCODING] ? new import___vite_browser_external$106.StringDecoder(this[ENCODING]) : null;
				if (options && options.debugExposeBuffer === true) Object.defineProperty(this, "buffer", { get: () => this[BUFFER] });
				if (options && options.debugExposePipes === true) Object.defineProperty(this, "pipes", { get: () => this[PIPES] });
				const { signal } = options;
				if (signal) {
					this[SIGNAL] = signal;
					if (signal.aborted) this[ABORT]();
					else signal.addEventListener("abort", () => this[ABORT]());
				}
			}
			/**
			* The amount of data stored in the buffer waiting to be read.
			*
			* For Buffer strings, this will be the total byte length.
			* For string encoding streams, this will be the string character length,
			* according to JavaScript's `string.length` logic.
			* For objectMode streams, this is a count of the items waiting to be
			* emitted.
			*/
			get bufferLength() {
				return this[BUFFERLENGTH];
			}
			/**
			* The `BufferEncoding` currently in use, or `null`
			*/
			get encoding() {
				return this[ENCODING];
			}
			/**
			* @deprecated - This is a read only property
			*/
			set encoding(_enc) {
				throw new Error("Encoding must be set at instantiation time");
			}
			/**
			* @deprecated - Encoding may only be set at instantiation time
			*/
			setEncoding(_enc) {
				throw new Error("Encoding must be set at instantiation time");
			}
			/**
			* True if this is an objectMode stream
			*/
			get objectMode() {
				return this[OBJECTMODE];
			}
			/**
			* @deprecated - This is a read-only property
			*/
			set objectMode(_om) {
				throw new Error("objectMode must be set at instantiation time");
			}
			/**
			* true if this is an async stream
			*/
			get ["async"]() {
				return this[ASYNC];
			}
			/**
			* Set to true to make this stream async.
			*
			* Once set, it cannot be unset, as this would potentially cause incorrect
			* behavior.  Ie, a sync stream can be made async, but an async stream
			* cannot be safely made sync.
			*/
			set ["async"](a) {
				this[ASYNC] = this[ASYNC] || !!a;
			}
			[ABORT]() {
				this[ABORTED] = true;
				this.emit("abort", this[SIGNAL]?.reason);
				this.destroy(this[SIGNAL]?.reason);
			}
			/**
			* True if the stream has been aborted.
			*/
			get aborted() {
				return this[ABORTED];
			}
			/**
			* No-op setter. Stream aborted status is set via the AbortSignal provided
			* in the constructor options.
			*/
			set aborted(_) {}
			write(chunk, encoding, cb) {
				if (this[ABORTED]) return false;
				if (this[EOF$1]) throw new Error("write after end");
				if (this[DESTROYED]) {
					this.emit("error", Object.assign(/* @__PURE__ */ new Error("Cannot call write after a stream was destroyed"), { code: "ERR_STREAM_DESTROYED" }));
					return true;
				}
				if (typeof encoding === "function") {
					cb = encoding;
					encoding = "utf8";
				}
				if (!encoding) encoding = "utf8";
				const fn = this[ASYNC] ? defer : nodefer;
				if (!this[OBJECTMODE] && !Buffer.isBuffer(chunk)) {
					if (isArrayBufferView(chunk)) chunk = Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
					else if (isArrayBufferLike(chunk)) chunk = Buffer.from(chunk);
					else if (typeof chunk !== "string") throw new Error("Non-contiguous data written to non-objectMode stream");
				}
				if (this[OBJECTMODE]) {
					/* c8 ignore start */
					if (this[FLOWING] && this[BUFFERLENGTH] !== 0) this[FLUSH](true);
					/* c8 ignore stop */
					if (this[FLOWING]) this.emit("data", chunk);
					else this[BUFFERPUSH](chunk);
					if (this[BUFFERLENGTH] !== 0) this.emit("readable");
					if (cb) fn(cb);
					return this[FLOWING];
				}
				if (!chunk.length) {
					if (this[BUFFERLENGTH] !== 0) this.emit("readable");
					if (cb) fn(cb);
					return this[FLOWING];
				}
				if (typeof chunk === "string" && !(encoding === this[ENCODING] && !this[DECODER]?.lastNeed)) chunk = Buffer.from(chunk, encoding);
				if (Buffer.isBuffer(chunk) && this[ENCODING]) chunk = this[DECODER].write(chunk);
				if (this[FLOWING] && this[BUFFERLENGTH] !== 0) this[FLUSH](true);
				if (this[FLOWING]) this.emit("data", chunk);
				else this[BUFFERPUSH](chunk);
				if (this[BUFFERLENGTH] !== 0) this.emit("readable");
				if (cb) fn(cb);
				return this[FLOWING];
			}
			/**
			* Low-level explicit read method.
			*
			* In objectMode, the argument is ignored, and one item is returned if
			* available.
			*
			* `n` is the number of bytes (or in the case of encoding streams,
			* characters) to consume. If `n` is not provided, then the entire buffer
			* is returned, or `null` is returned if no data is available.
			*
			* If `n` is greater that the amount of data in the internal buffer,
			* then `null` is returned.
			*/
			read(n) {
				if (this[DESTROYED]) return null;
				this[DISCARDED] = false;
				if (this[BUFFERLENGTH] === 0 || n === 0 || n && n > this[BUFFERLENGTH]) {
					this[MAYBE_EMIT_END]();
					return null;
				}
				if (this[OBJECTMODE]) n = null;
				if (this[BUFFER].length > 1 && !this[OBJECTMODE]) this[BUFFER] = [this[ENCODING] ? this[BUFFER].join("") : Buffer.concat(this[BUFFER], this[BUFFERLENGTH])];
				const ret = this[READ](n || null, this[BUFFER][0]);
				this[MAYBE_EMIT_END]();
				return ret;
			}
			[READ](n, chunk) {
				if (this[OBJECTMODE]) this[BUFFERSHIFT]();
				else {
					const c = chunk;
					if (n === c.length || n === null) this[BUFFERSHIFT]();
					else if (typeof c === "string") {
						this[BUFFER][0] = c.slice(n);
						chunk = c.slice(0, n);
						this[BUFFERLENGTH] -= n;
					} else {
						this[BUFFER][0] = c.subarray(n);
						chunk = c.subarray(0, n);
						this[BUFFERLENGTH] -= n;
					}
				}
				this.emit("data", chunk);
				if (!this[BUFFER].length && !this[EOF$1]) this.emit("drain");
				return chunk;
			}
			end(chunk, encoding, cb) {
				if (typeof chunk === "function") {
					cb = chunk;
					chunk = void 0;
				}
				if (typeof encoding === "function") {
					cb = encoding;
					encoding = "utf8";
				}
				if (chunk !== void 0) this.write(chunk, encoding);
				if (cb) this.once("end", cb);
				this[EOF$1] = true;
				this.writable = false;
				if (this[FLOWING] || !this[PAUSED]) this[MAYBE_EMIT_END]();
				return this;
			}
			[RESUME]() {
				if (this[DESTROYED]) return;
				if (!this[DATALISTENERS] && !this[PIPES].length) this[DISCARDED] = true;
				this[PAUSED] = false;
				this[FLOWING] = true;
				this.emit("resume");
				if (this[BUFFER].length) this[FLUSH]();
				else if (this[EOF$1]) this[MAYBE_EMIT_END]();
				else this.emit("drain");
			}
			/**
			* Resume the stream if it is currently in a paused state
			*
			* If called when there are no pipe destinations or `data` event listeners,
			* this will place the stream in a "discarded" state, where all data will
			* be thrown away. The discarded state is removed if a pipe destination or
			* data handler is added, if pause() is called, or if any synchronous or
			* asynchronous iteration is started.
			*/
			resume() {
				return this[RESUME]();
			}
			/**
			* Pause the stream
			*/
			pause() {
				this[FLOWING] = false;
				this[PAUSED] = true;
				this[DISCARDED] = false;
			}
			/**
			* true if the stream has been forcibly destroyed
			*/
			get destroyed() {
				return this[DESTROYED];
			}
			/**
			* true if the stream is currently in a flowing state, meaning that
			* any writes will be immediately emitted.
			*/
			get flowing() {
				return this[FLOWING];
			}
			/**
			* true if the stream is currently in a paused state
			*/
			get paused() {
				return this[PAUSED];
			}
			[BUFFERPUSH](chunk) {
				if (this[OBJECTMODE]) this[BUFFERLENGTH] += 1;
				else this[BUFFERLENGTH] += chunk.length;
				this[BUFFER].push(chunk);
			}
			[BUFFERSHIFT]() {
				if (this[OBJECTMODE]) this[BUFFERLENGTH] -= 1;
				else this[BUFFERLENGTH] -= this[BUFFER][0].length;
				return this[BUFFER].shift();
			}
			[FLUSH](noDrain = false) {
				do;
				while (this[FLUSHCHUNK](this[BUFFERSHIFT]()) && this[BUFFER].length);
				if (!noDrain && !this[BUFFER].length && !this[EOF$1]) this.emit("drain");
			}
			[FLUSHCHUNK](chunk) {
				this.emit("data", chunk);
				return this[FLOWING];
			}
			/**
			* Pipe all data emitted by this stream into the destination provided.
			*
			* Triggers the flow of data.
			*/
			pipe(dest, opts) {
				if (this[DESTROYED]) return dest;
				this[DISCARDED] = false;
				const ended = this[EMITTED_END];
				opts = opts || {};
				if (dest === proc$2.stdout || dest === proc$2.stderr) opts.end = false;
				else opts.end = opts.end !== false;
				opts.proxyErrors = !!opts.proxyErrors;
				if (ended) {
					if (opts.end) dest.end();
				} else {
					this[PIPES].push(!opts.proxyErrors ? new Pipe(this, dest, opts) : new PipeProxyErrors(this, dest, opts));
					if (this[ASYNC]) defer(() => this[RESUME]());
					else this[RESUME]();
				}
				return dest;
			}
			/**
			* Fully unhook a piped destination stream.
			*
			* If the destination stream was the only consumer of this stream (ie,
			* there are no other piped destinations or `'data'` event listeners)
			* then the flow of data will stop until there is another consumer or
			* {@link Minipass#resume} is explicitly called.
			*/
			unpipe(dest) {
				const p = this[PIPES].find((p) => p.dest === dest);
				if (p) {
					if (this[PIPES].length === 1) {
						if (this[FLOWING] && this[DATALISTENERS] === 0) this[FLOWING] = false;
						this[PIPES] = [];
					} else this[PIPES].splice(this[PIPES].indexOf(p), 1);
					p.unpipe();
				}
			}
			/**
			* Alias for {@link Minipass#on}
			*/
			addListener(ev, handler) {
				return this.on(ev, handler);
			}
			/**
			* Mostly identical to `EventEmitter.on`, with the following
			* behavior differences to prevent data loss and unnecessary hangs:
			*
			* - Adding a 'data' event handler will trigger the flow of data
			*
			* - Adding a 'readable' event handler when there is data waiting to be read
			*   will cause 'readable' to be emitted immediately.
			*
			* - Adding an 'endish' event handler ('end', 'finish', etc.) which has
			*   already passed will cause the event to be emitted immediately and all
			*   handlers removed.
			*
			* - Adding an 'error' event handler after an error has been emitted will
			*   cause the event to be re-emitted immediately with the error previously
			*   raised.
			*/
			on(ev, handler) {
				const ret = super.on(ev, handler);
				if (ev === "data") {
					this[DISCARDED] = false;
					this[DATALISTENERS]++;
					if (!this[PIPES].length && !this[FLOWING]) this[RESUME]();
				} else if (ev === "readable" && this[BUFFERLENGTH] !== 0) super.emit("readable");
				else if (isEndish(ev) && this[EMITTED_END]) {
					super.emit(ev);
					this.removeAllListeners(ev);
				} else if (ev === "error" && this[EMITTED_ERROR]) {
					const h = handler;
					if (this[ASYNC]) defer(() => h.call(this, this[EMITTED_ERROR]));
					else h.call(this, this[EMITTED_ERROR]);
				}
				return ret;
			}
			/**
			* Alias for {@link Minipass#off}
			*/
			removeListener(ev, handler) {
				return this.off(ev, handler);
			}
			/**
			* Mostly identical to `EventEmitter.off`
			*
			* If a 'data' event handler is removed, and it was the last consumer
			* (ie, there are no pipe destinations or other 'data' event listeners),
			* then the flow of data will stop until there is another consumer or
			* {@link Minipass#resume} is explicitly called.
			*/
			off(ev, handler) {
				const ret = super.off(ev, handler);
				if (ev === "data") {
					this[DATALISTENERS] = this.listeners("data").length;
					if (this[DATALISTENERS] === 0 && !this[DISCARDED] && !this[PIPES].length) this[FLOWING] = false;
				}
				return ret;
			}
			/**
			* Mostly identical to `EventEmitter.removeAllListeners`
			*
			* If all 'data' event handlers are removed, and they were the last consumer
			* (ie, there are no pipe destinations), then the flow of data will stop
			* until there is another consumer or {@link Minipass#resume} is explicitly
			* called.
			*/
			removeAllListeners(ev) {
				const ret = super.removeAllListeners(ev);
				if (ev === "data" || ev === void 0) {
					this[DATALISTENERS] = 0;
					if (!this[DISCARDED] && !this[PIPES].length) this[FLOWING] = false;
				}
				return ret;
			}
			/**
			* true if the 'end' event has been emitted
			*/
			get emittedEnd() {
				return this[EMITTED_END];
			}
			[MAYBE_EMIT_END]() {
				if (!this[EMITTING_END] && !this[EMITTED_END] && !this[DESTROYED] && this[BUFFER].length === 0 && this[EOF$1]) {
					this[EMITTING_END] = true;
					this.emit("end");
					this.emit("prefinish");
					this.emit("finish");
					if (this[CLOSED]) this.emit("close");
					this[EMITTING_END] = false;
				}
			}
			/**
			* Mostly identical to `EventEmitter.emit`, with the following
			* behavior differences to prevent data loss and unnecessary hangs:
			*
			* If the stream has been destroyed, and the event is something other
			* than 'close' or 'error', then `false` is returned and no handlers
			* are called.
			*
			* If the event is 'end', and has already been emitted, then the event
			* is ignored. If the stream is in a paused or non-flowing state, then
			* the event will be deferred until data flow resumes. If the stream is
			* async, then handlers will be called on the next tick rather than
			* immediately.
			*
			* If the event is 'close', and 'end' has not yet been emitted, then
			* the event will be deferred until after 'end' is emitted.
			*
			* If the event is 'error', and an AbortSignal was provided for the stream,
			* and there are no listeners, then the event is ignored, matching the
			* behavior of node core streams in the presense of an AbortSignal.
			*
			* If the event is 'finish' or 'prefinish', then all listeners will be
			* removed after emitting the event, to prevent double-firing.
			*/
			emit(ev, ...args) {
				const data = args[0];
				if (ev !== "error" && ev !== "close" && ev !== DESTROYED && this[DESTROYED]) return false;
				else if (ev === "data") return !this[OBJECTMODE] && !data ? false : this[ASYNC] ? (defer(() => this[EMITDATA](data)), true) : this[EMITDATA](data);
				else if (ev === "end") return this[EMITEND]();
				else if (ev === "close") {
					this[CLOSED] = true;
					if (!this[EMITTED_END] && !this[DESTROYED]) return false;
					const ret = super.emit("close");
					this.removeAllListeners("close");
					return ret;
				} else if (ev === "error") {
					this[EMITTED_ERROR] = data;
					super.emit(ERROR, data);
					const ret = !this[SIGNAL] || this.listeners("error").length ? super.emit("error", data) : false;
					this[MAYBE_EMIT_END]();
					return ret;
				} else if (ev === "resume") {
					const ret = super.emit("resume");
					this[MAYBE_EMIT_END]();
					return ret;
				} else if (ev === "finish" || ev === "prefinish") {
					const ret = super.emit(ev);
					this.removeAllListeners(ev);
					return ret;
				}
				const ret = super.emit(ev, ...args);
				this[MAYBE_EMIT_END]();
				return ret;
			}
			[EMITDATA](data) {
				for (const p of this[PIPES]) if (p.dest.write(data) === false) this.pause();
				const ret = this[DISCARDED] ? false : super.emit("data", data);
				this[MAYBE_EMIT_END]();
				return ret;
			}
			[EMITEND]() {
				if (this[EMITTED_END]) return false;
				this[EMITTED_END] = true;
				this.readable = false;
				return this[ASYNC] ? (defer(() => this[EMITEND2]()), true) : this[EMITEND2]();
			}
			[EMITEND2]() {
				if (this[DECODER]) {
					const data = this[DECODER].end();
					if (data) {
						for (const p of this[PIPES]) p.dest.write(data);
						if (!this[DISCARDED]) super.emit("data", data);
					}
				}
				for (const p of this[PIPES]) p.end();
				const ret = super.emit("end");
				this.removeAllListeners("end");
				return ret;
			}
			/**
			* Return a Promise that resolves to an array of all emitted data once
			* the stream ends.
			*/
			async collect() {
				const buf = Object.assign([], { dataLength: 0 });
				if (!this[OBJECTMODE]) buf.dataLength = 0;
				const p = this.promise();
				this.on("data", (c) => {
					buf.push(c);
					if (!this[OBJECTMODE]) buf.dataLength += c.length;
				});
				await p;
				return buf;
			}
			/**
			* Return a Promise that resolves to the concatenation of all emitted data
			* once the stream ends.
			*
			* Not allowed on objectMode streams.
			*/
			async concat() {
				if (this[OBJECTMODE]) throw new Error("cannot concat in objectMode");
				const buf = await this.collect();
				return this[ENCODING] ? buf.join("") : Buffer.concat(buf, buf.dataLength);
			}
			/**
			* Return a void Promise that resolves once the stream ends.
			*/
			async promise() {
				return new Promise((resolve, reject) => {
					this.on(DESTROYED, () => reject(/* @__PURE__ */ new Error("stream destroyed")));
					this.on("error", (er) => reject(er));
					this.on("end", () => resolve());
				});
			}
			/**
			* Asynchronous `for await of` iteration.
			*
			* This will continue emitting all chunks until the stream terminates.
			*/
			[Symbol.asyncIterator]() {
				this[DISCARDED] = false;
				let stopped = false;
				const stop = async () => {
					this.pause();
					stopped = true;
					return {
						value: void 0,
						done: true
					};
				};
				const next = () => {
					if (stopped) return stop();
					const res = this.read();
					if (res !== null) return Promise.resolve({
						done: false,
						value: res
					});
					if (this[EOF$1]) return stop();
					let resolve;
					let reject;
					const onerr = (er) => {
						this.off("data", ondata);
						this.off("end", onend);
						this.off(DESTROYED, ondestroy);
						stop();
						reject(er);
					};
					const ondata = (value) => {
						this.off("error", onerr);
						this.off("end", onend);
						this.off(DESTROYED, ondestroy);
						this.pause();
						resolve({
							value,
							done: !!this[EOF$1]
						});
					};
					const onend = () => {
						this.off("error", onerr);
						this.off("data", ondata);
						this.off(DESTROYED, ondestroy);
						stop();
						resolve({
							done: true,
							value: void 0
						});
					};
					const ondestroy = () => onerr(/* @__PURE__ */ new Error("stream destroyed"));
					return new Promise((res, rej) => {
						reject = rej;
						resolve = res;
						this.once(DESTROYED, ondestroy);
						this.once("error", onerr);
						this.once("end", onend);
						this.once("data", ondata);
					});
				};
				return {
					next,
					throw: stop,
					return: stop,
					[Symbol.asyncIterator]() {
						return this;
					},
					[Symbol.asyncDispose]: async () => {}
				};
			}
			/**
			* Synchronous `for of` iteration.
			*
			* The iteration will terminate when the internal buffer runs out, even
			* if the stream has not yet terminated.
			*/
			[Symbol.iterator]() {
				this[DISCARDED] = false;
				let stopped = false;
				const stop = () => {
					this.pause();
					this.off(ERROR, stop);
					this.off(DESTROYED, stop);
					this.off("end", stop);
					stopped = true;
					return {
						done: true,
						value: void 0
					};
				};
				const next = () => {
					if (stopped) return stop();
					const value = this.read();
					return value === null ? stop() : {
						done: false,
						value
					};
				};
				this.once("end", stop);
				this.once(ERROR, stop);
				this.once(DESTROYED, stop);
				return {
					next,
					throw: stop,
					return: stop,
					[Symbol.iterator]() {
						return this;
					},
					[Symbol.dispose]: () => {}
				};
			}
			/**
			* Destroy a stream, preventing it from being used for any further purpose.
			*
			* If the stream has a `close()` method, then it will be called on
			* destruction.
			*
			* After destruction, any attempt to write data, read data, or emit most
			* events will be ignored.
			*
			* If an error argument is provided, then it will be emitted in an
			* 'error' event.
			*/
			destroy(er) {
				if (this[DESTROYED]) {
					if (er) this.emit("error", er);
					else this.emit(DESTROYED);
					return this;
				}
				this[DESTROYED] = true;
				this[DISCARDED] = true;
				this[BUFFER].length = 0;
				this[BUFFERLENGTH] = 0;
				const wc = this;
				if (typeof wc.close === "function" && !this[CLOSED]) wc.close();
				if (er) this.emit("error", er);
				else this.emit(DESTROYED);
				return this;
			}
			/**
			* Alias for {@link isStream}
			*
			* Former export location, maintained for backwards compatibility.
			*
			* @deprecated
			*/
			static get isStream() {
				return isStream;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/events@3.3.0/node_modules/events/events.js
var require_events = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var R = typeof Reflect === "object" ? Reflect : null;
	var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply(target, receiver, args) {
		return Function.prototype.apply.call(target, receiver, args);
	};
	var ReflectOwnKeys;
	if (R && typeof R.ownKeys === "function") ReflectOwnKeys = R.ownKeys;
	else if (Object.getOwnPropertySymbols) ReflectOwnKeys = function ReflectOwnKeys(target) {
		return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
	};
	else ReflectOwnKeys = function ReflectOwnKeys(target) {
		return Object.getOwnPropertyNames(target);
	};
	function ProcessEmitWarning(warning) {
		if (console && console.warn) console.warn(warning);
	}
	var NumberIsNaN = Number.isNaN || function NumberIsNaN(value) {
		return value !== value;
	};
	function EventEmitter() {
		EventEmitter.init.call(this);
	}
	module.exports = EventEmitter;
	module.exports.once = once;
	EventEmitter.EventEmitter = EventEmitter;
	EventEmitter.prototype._events = void 0;
	EventEmitter.prototype._eventsCount = 0;
	EventEmitter.prototype._maxListeners = void 0;
	var defaultMaxListeners = 10;
	function checkListener(listener) {
		if (typeof listener !== "function") throw new TypeError("The \"listener\" argument must be of type Function. Received type " + typeof listener);
	}
	Object.defineProperty(EventEmitter, "defaultMaxListeners", {
		enumerable: true,
		get: function() {
			return defaultMaxListeners;
		},
		set: function(arg) {
			if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) throw new RangeError("The value of \"defaultMaxListeners\" is out of range. It must be a non-negative number. Received " + arg + ".");
			defaultMaxListeners = arg;
		}
	});
	EventEmitter.init = function() {
		if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
			this._events = Object.create(null);
			this._eventsCount = 0;
		}
		this._maxListeners = this._maxListeners || void 0;
	};
	EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
		if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) throw new RangeError("The value of \"n\" is out of range. It must be a non-negative number. Received " + n + ".");
		this._maxListeners = n;
		return this;
	};
	function _getMaxListeners(that) {
		if (that._maxListeners === void 0) return EventEmitter.defaultMaxListeners;
		return that._maxListeners;
	}
	EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
		return _getMaxListeners(this);
	};
	EventEmitter.prototype.emit = function emit(type) {
		var args = [];
		for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
		var doError = type === "error";
		var events = this._events;
		if (events !== void 0) doError = doError && events.error === void 0;
		else if (!doError) return false;
		if (doError) {
			var er;
			if (args.length > 0) er = args[0];
			if (er instanceof Error) throw er;
			var err = /* @__PURE__ */ new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
			err.context = er;
			throw err;
		}
		var handler = events[type];
		if (handler === void 0) return false;
		if (typeof handler === "function") ReflectApply(handler, this, args);
		else {
			var len = handler.length;
			var listeners = arrayClone(handler, len);
			for (var i = 0; i < len; ++i) ReflectApply(listeners[i], this, args);
		}
		return true;
	};
	function _addListener(target, type, listener, prepend) {
		var m;
		var events;
		var existing;
		checkListener(listener);
		events = target._events;
		if (events === void 0) {
			events = target._events = Object.create(null);
			target._eventsCount = 0;
		} else {
			if (events.newListener !== void 0) {
				target.emit("newListener", type, listener.listener ? listener.listener : listener);
				events = target._events;
			}
			existing = events[type];
		}
		if (existing === void 0) {
			existing = events[type] = listener;
			++target._eventsCount;
		} else {
			if (typeof existing === "function") existing = events[type] = prepend ? [listener, existing] : [existing, listener];
			else if (prepend) existing.unshift(listener);
			else existing.push(listener);
			m = _getMaxListeners(target);
			if (m > 0 && existing.length > m && !existing.warned) {
				existing.warned = true;
				var w = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
				w.name = "MaxListenersExceededWarning";
				w.emitter = target;
				w.type = type;
				w.count = existing.length;
				ProcessEmitWarning(w);
			}
		}
		return target;
	}
	EventEmitter.prototype.addListener = function addListener(type, listener) {
		return _addListener(this, type, listener, false);
	};
	EventEmitter.prototype.on = EventEmitter.prototype.addListener;
	EventEmitter.prototype.prependListener = function prependListener(type, listener) {
		return _addListener(this, type, listener, true);
	};
	function onceWrapper() {
		if (!this.fired) {
			this.target.removeListener(this.type, this.wrapFn);
			this.fired = true;
			if (arguments.length === 0) return this.listener.call(this.target);
			return this.listener.apply(this.target, arguments);
		}
	}
	function _onceWrap(target, type, listener) {
		var state = {
			fired: false,
			wrapFn: void 0,
			target,
			type,
			listener
		};
		var wrapped = onceWrapper.bind(state);
		wrapped.listener = listener;
		state.wrapFn = wrapped;
		return wrapped;
	}
	EventEmitter.prototype.once = function once(type, listener) {
		checkListener(listener);
		this.on(type, _onceWrap(this, type, listener));
		return this;
	};
	EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
		checkListener(listener);
		this.prependListener(type, _onceWrap(this, type, listener));
		return this;
	};
	EventEmitter.prototype.removeListener = function removeListener(type, listener) {
		var list, events, position, i, originalListener;
		checkListener(listener);
		events = this._events;
		if (events === void 0) return this;
		list = events[type];
		if (list === void 0) return this;
		if (list === listener || list.listener === listener) {
			if (--this._eventsCount === 0) this._events = Object.create(null);
			else {
				delete events[type];
				if (events.removeListener) this.emit("removeListener", type, list.listener || listener);
			}
		} else if (typeof list !== "function") {
			position = -1;
			for (i = list.length - 1; i >= 0; i--) if (list[i] === listener || list[i].listener === listener) {
				originalListener = list[i].listener;
				position = i;
				break;
			}
			if (position < 0) return this;
			if (position === 0) list.shift();
			else spliceOne(list, position);
			if (list.length === 1) events[type] = list[0];
			if (events.removeListener !== void 0) this.emit("removeListener", type, originalListener || listener);
		}
		return this;
	};
	EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
	EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
		var listeners, events = this._events, i;
		if (events === void 0) return this;
		if (events.removeListener === void 0) {
			if (arguments.length === 0) {
				this._events = Object.create(null);
				this._eventsCount = 0;
			} else if (events[type] !== void 0) {
				if (--this._eventsCount === 0) this._events = Object.create(null);
				else delete events[type];
			}
			return this;
		}
		if (arguments.length === 0) {
			var keys = Object.keys(events);
			var key;
			for (i = 0; i < keys.length; ++i) {
				key = keys[i];
				if (key === "removeListener") continue;
				this.removeAllListeners(key);
			}
			this.removeAllListeners("removeListener");
			this._events = Object.create(null);
			this._eventsCount = 0;
			return this;
		}
		listeners = events[type];
		if (typeof listeners === "function") this.removeListener(type, listeners);
		else if (listeners !== void 0) for (i = listeners.length - 1; i >= 0; i--) this.removeListener(type, listeners[i]);
		return this;
	};
	function _listeners(target, type, unwrap) {
		var events = target._events;
		if (events === void 0) return [];
		var evlistener = events[type];
		if (evlistener === void 0) return [];
		if (typeof evlistener === "function") return unwrap ? [evlistener.listener || evlistener] : [evlistener];
		return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
	}
	EventEmitter.prototype.listeners = function listeners(type) {
		return _listeners(this, type, true);
	};
	EventEmitter.prototype.rawListeners = function rawListeners(type) {
		return _listeners(this, type, false);
	};
	EventEmitter.listenerCount = function(emitter, type) {
		if (typeof emitter.listenerCount === "function") return emitter.listenerCount(type);
		else return listenerCount.call(emitter, type);
	};
	EventEmitter.prototype.listenerCount = listenerCount;
	function listenerCount(type) {
		var events = this._events;
		if (events !== void 0) {
			var evlistener = events[type];
			if (typeof evlistener === "function") return 1;
			else if (evlistener !== void 0) return evlistener.length;
		}
		return 0;
	}
	EventEmitter.prototype.eventNames = function eventNames() {
		return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
	};
	function arrayClone(arr, n) {
		var copy = new Array(n);
		for (var i = 0; i < n; ++i) copy[i] = arr[i];
		return copy;
	}
	function spliceOne(list, index) {
		for (; index + 1 < list.length; index++) list[index] = list[index + 1];
		list.pop();
	}
	function unwrapListeners(arr) {
		var ret = new Array(arr.length);
		for (var i = 0; i < ret.length; ++i) ret[i] = arr[i].listener || arr[i];
		return ret;
	}
	function once(emitter, name) {
		return new Promise(function(resolve, reject) {
			function errorListener(err) {
				emitter.removeListener(name, resolver);
				reject(err);
			}
			function resolver() {
				if (typeof emitter.removeListener === "function") emitter.removeListener("error", errorListener);
				resolve([].slice.call(arguments));
			}
			eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
			if (name !== "error") addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
		});
	}
	function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
		if (typeof emitter.on === "function") eventTargetAgnosticAddListener(emitter, "error", handler, flags);
	}
	function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
		if (typeof emitter.on === "function") {
			if (flags.once) emitter.once(name, listener);
			else emitter.on(name, listener);
		} else if (typeof emitter.addEventListener === "function") emitter.addEventListener(name, function wrapListener(arg) {
			if (flags.once) emitter.removeEventListener(name, wrapListener);
			listener(arg);
		});
		else throw new TypeError("The \"emitter\" argument must be of type EventEmitter. Received type " + typeof emitter);
	}
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/identity.js
function isCollection$1(node) {
	if (node && typeof node === "object") switch (node[NODE_TYPE]) {
		case MAP:
		case SEQ: return true;
	}
	return false;
}
function isNode(node) {
	if (node && typeof node === "object") switch (node[NODE_TYPE]) {
		case ALIAS:
		case MAP:
		case SCALAR$1:
		case SEQ: return true;
	}
	return false;
}
var ALIAS, DOC, MAP, PAIR, SCALAR$1, SEQ, NODE_TYPE, isAlias, isDocument, isMap, isPair, isScalar$1, isSeq, hasAnchor;
var init_identity = __esmMin((() => {
	ALIAS = Symbol.for("yaml.alias");
	DOC = Symbol.for("yaml.document");
	MAP = Symbol.for("yaml.map");
	PAIR = Symbol.for("yaml.pair");
	SCALAR$1 = Symbol.for("yaml.scalar");
	SEQ = Symbol.for("yaml.seq");
	NODE_TYPE = Symbol.for("yaml.node.type");
	isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
	isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
	isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
	isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
	isScalar$1 = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR$1;
	isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
	hasAnchor = (node) => (isScalar$1(node) || isCollection$1(node)) && !!node.anchor;
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/visit.js
/**
* Apply a visitor to an AST node or document.
*
* Walks through the tree (depth-first) starting from `node`, calling a
* `visitor` function with three arguments:
*   - `key`: For sequence values and map `Pair`, the node's index in the
*     collection. Within a `Pair`, `'key'` or `'value'`, correspondingly.
*     `null` for the root node.
*   - `node`: The current node.
*   - `path`: The ancestry of the current node.
*
* The return value of the visitor may be used to control the traversal:
*   - `undefined` (default): Do nothing and continue
*   - `visit.SKIP`: Do not visit the children of this node, continue with next
*     sibling
*   - `visit.BREAK`: Terminate traversal completely
*   - `visit.REMOVE`: Remove the current node, then continue with the next one
*   - `Node`: Replace the current node, then continue by visiting it
*   - `number`: While iterating the items of a sequence or map, set the index
*     of the next step. This is useful especially if the index of the current
*     node has changed.
*
* If `visitor` is a single function, it will be called with all values
* encountered in the tree, including e.g. `null` values. Alternatively,
* separate visitor functions may be defined for each `Map`, `Pair`, `Seq`,
* `Alias` and `Scalar` node. To define the same visitor function for more than
* one node type, use the `Collection` (map and seq), `Value` (map, seq & scalar)
* and `Node` (alias, map, seq & scalar) targets. Of all these, only the most
* specific defined one will be used for each node.
*/
function visit$1(node, visitor) {
	const visitor_ = initVisitor(visitor);
	if (isDocument(node)) {
		if (visit_(null, node.contents, visitor_, Object.freeze([node])) === REMOVE$1) node.contents = null;
	} else visit_(null, node, visitor_, Object.freeze([]));
}
function visit_(key, node, visitor, path) {
	const ctrl = callVisitor(key, node, visitor, path);
	if (isNode(ctrl) || isPair(ctrl)) {
		replaceNode(key, path, ctrl);
		return visit_(key, ctrl, visitor, path);
	}
	if (typeof ctrl !== "symbol") {
		if (isCollection$1(node)) {
			path = Object.freeze(path.concat(node));
			for (let i = 0; i < node.items.length; ++i) {
				const ci = visit_(i, node.items[i], visitor, path);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK$1) return BREAK$1;
				else if (ci === REMOVE$1) {
					node.items.splice(i, 1);
					i -= 1;
				}
			}
		} else if (isPair(node)) {
			path = Object.freeze(path.concat(node));
			const ck = visit_("key", node.key, visitor, path);
			if (ck === BREAK$1) return BREAK$1;
			else if (ck === REMOVE$1) node.key = null;
			const cv = visit_("value", node.value, visitor, path);
			if (cv === BREAK$1) return BREAK$1;
			else if (cv === REMOVE$1) node.value = null;
		}
	}
	return ctrl;
}
/**
* Apply an async visitor to an AST node or document.
*
* Walks through the tree (depth-first) starting from `node`, calling a
* `visitor` function with three arguments:
*   - `key`: For sequence values and map `Pair`, the node's index in the
*     collection. Within a `Pair`, `'key'` or `'value'`, correspondingly.
*     `null` for the root node.
*   - `node`: The current node.
*   - `path`: The ancestry of the current node.
*
* The return value of the visitor may be used to control the traversal:
*   - `Promise`: Must resolve to one of the following values
*   - `undefined` (default): Do nothing and continue
*   - `visit.SKIP`: Do not visit the children of this node, continue with next
*     sibling
*   - `visit.BREAK`: Terminate traversal completely
*   - `visit.REMOVE`: Remove the current node, then continue with the next one
*   - `Node`: Replace the current node, then continue by visiting it
*   - `number`: While iterating the items of a sequence or map, set the index
*     of the next step. This is useful especially if the index of the current
*     node has changed.
*
* If `visitor` is a single function, it will be called with all values
* encountered in the tree, including e.g. `null` values. Alternatively,
* separate visitor functions may be defined for each `Map`, `Pair`, `Seq`,
* `Alias` and `Scalar` node. To define the same visitor function for more than
* one node type, use the `Collection` (map and seq), `Value` (map, seq & scalar)
* and `Node` (alias, map, seq & scalar) targets. Of all these, only the most
* specific defined one will be used for each node.
*/
async function visitAsync(node, visitor) {
	const visitor_ = initVisitor(visitor);
	if (isDocument(node)) {
		if (await visitAsync_(null, node.contents, visitor_, Object.freeze([node])) === REMOVE$1) node.contents = null;
	} else await visitAsync_(null, node, visitor_, Object.freeze([]));
}
async function visitAsync_(key, node, visitor, path) {
	const ctrl = await callVisitor(key, node, visitor, path);
	if (isNode(ctrl) || isPair(ctrl)) {
		replaceNode(key, path, ctrl);
		return visitAsync_(key, ctrl, visitor, path);
	}
	if (typeof ctrl !== "symbol") {
		if (isCollection$1(node)) {
			path = Object.freeze(path.concat(node));
			for (let i = 0; i < node.items.length; ++i) {
				const ci = await visitAsync_(i, node.items[i], visitor, path);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK$1) return BREAK$1;
				else if (ci === REMOVE$1) {
					node.items.splice(i, 1);
					i -= 1;
				}
			}
		} else if (isPair(node)) {
			path = Object.freeze(path.concat(node));
			const ck = await visitAsync_("key", node.key, visitor, path);
			if (ck === BREAK$1) return BREAK$1;
			else if (ck === REMOVE$1) node.key = null;
			const cv = await visitAsync_("value", node.value, visitor, path);
			if (cv === BREAK$1) return BREAK$1;
			else if (cv === REMOVE$1) node.value = null;
		}
	}
	return ctrl;
}
function initVisitor(visitor) {
	if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) return Object.assign({
		Alias: visitor.Node,
		Map: visitor.Node,
		Scalar: visitor.Node,
		Seq: visitor.Node
	}, visitor.Value && {
		Map: visitor.Value,
		Scalar: visitor.Value,
		Seq: visitor.Value
	}, visitor.Collection && {
		Map: visitor.Collection,
		Seq: visitor.Collection
	}, visitor);
	return visitor;
}
function callVisitor(key, node, visitor, path) {
	if (typeof visitor === "function") return visitor(key, node, path);
	if (isMap(node)) return visitor.Map?.(key, node, path);
	if (isSeq(node)) return visitor.Seq?.(key, node, path);
	if (isPair(node)) return visitor.Pair?.(key, node, path);
	if (isScalar$1(node)) return visitor.Scalar?.(key, node, path);
	if (isAlias(node)) return visitor.Alias?.(key, node, path);
}
function replaceNode(key, path, node) {
	const parent = path[path.length - 1];
	if (isCollection$1(parent)) parent.items[key] = node;
	else if (isPair(parent)) {
		if (key === "key") parent.key = node;
		else parent.value = node;
	} else if (isDocument(parent)) parent.contents = node;
	else {
		const pt = isAlias(parent) ? "alias" : "scalar";
		throw new Error(`Cannot replace node with ${pt} parent`);
	}
}
var BREAK$1, SKIP$1, REMOVE$1;
var init_visit = __esmMin((() => {
	init_identity();
	BREAK$1 = Symbol("break visit");
	SKIP$1 = Symbol("skip children");
	REMOVE$1 = Symbol("remove node");
	/** Terminate visit traversal completely */
	visit$1.BREAK = BREAK$1;
	/** Do not visit the children of the current node */
	visit$1.SKIP = SKIP$1;
	/** Remove the current node */
	visit$1.REMOVE = REMOVE$1;
	/** Terminate visit traversal completely */
	visitAsync.BREAK = BREAK$1;
	/** Do not visit the children of the current node */
	visitAsync.SKIP = SKIP$1;
	/** Remove the current node */
	visitAsync.REMOVE = REMOVE$1;
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/directives.js
var escapeChars, escapeTagName, Directives;
var init_directives = __esmMin((() => {
	init_identity();
	init_visit();
	escapeChars = {
		"!": "%21",
		",": "%2C",
		"[": "%5B",
		"]": "%5D",
		"{": "%7B",
		"}": "%7D"
	};
	escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
	Directives = class Directives {
		constructor(yaml, tags) {
			/**
			* The directives-end/doc-start marker `---`. If `null`, a marker may still be
			* included in the document's stringified representation.
			*/
			this.docStart = null;
			/** The doc-end marker `...`.  */
			this.docEnd = false;
			this.yaml = Object.assign({}, Directives.defaultYaml, yaml);
			this.tags = Object.assign({}, Directives.defaultTags, tags);
		}
		clone() {
			const copy = new Directives(this.yaml, this.tags);
			copy.docStart = this.docStart;
			return copy;
		}
		/**
		* During parsing, get a Directives instance for the current document and
		* update the stream state according to the current version's spec.
		*/
		atDocument() {
			const res = new Directives(this.yaml, this.tags);
			switch (this.yaml.version) {
				case "1.1":
					this.atNextDocument = true;
					break;
				case "1.2":
					this.atNextDocument = false;
					this.yaml = {
						explicit: Directives.defaultYaml.explicit,
						version: "1.2"
					};
					this.tags = Object.assign({}, Directives.defaultTags);
			}
			return res;
		}
		/**
		* @param onError - May be called even if the action was successful
		* @returns `true` on success
		*/
		add(line, onError) {
			if (this.atNextDocument) {
				this.yaml = {
					explicit: Directives.defaultYaml.explicit,
					version: "1.1"
				};
				this.tags = Object.assign({}, Directives.defaultTags);
				this.atNextDocument = false;
			}
			const parts = line.trim().split(/[ \t]+/);
			const name = parts.shift();
			switch (name) {
				case "%TAG": {
					if (parts.length !== 2) {
						onError(0, "%TAG directive should contain exactly two parts");
						if (parts.length < 2) return false;
					}
					const [handle, prefix] = parts;
					this.tags[handle] = prefix;
					return true;
				}
				case "%YAML": {
					this.yaml.explicit = true;
					if (parts.length !== 1) {
						onError(0, "%YAML directive should contain exactly one part");
						return false;
					}
					const [version] = parts;
					if (version === "1.1" || version === "1.2") {
						this.yaml.version = version;
						return true;
					} else {
						const isValid = /^\d+\.\d+$/.test(version);
						onError(6, `Unsupported YAML version ${version}`, isValid);
						return false;
					}
				}
				default:
					onError(0, `Unknown directive ${name}`, true);
					return false;
			}
		}
		/**
		* Resolves a tag, matching handles to those defined in %TAG directives.
		*
		* @returns Resolved tag, which may also be the non-specific tag `'!'` or a
		*   `'!local'` tag, or `null` if unresolvable.
		*/
		tagName(source, onError) {
			if (source === "!") return "!";
			if (source[0] !== "!") {
				onError(`Not a valid tag: ${source}`);
				return null;
			}
			if (source[1] === "<") {
				const verbatim = source.slice(2, -1);
				if (verbatim === "!" || verbatim === "!!") {
					onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
					return null;
				}
				if (source[source.length - 1] !== ">") onError("Verbatim tags must end with a >");
				return verbatim;
			}
			const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
			if (!suffix) onError(`The ${source} tag has no suffix`);
			const prefix = this.tags[handle];
			if (prefix) try {
				return prefix + decodeURIComponent(suffix);
			} catch (error) {
				onError(String(error));
				return null;
			}
			if (handle === "!") return source;
			onError(`Could not resolve tag: ${source}`);
			return null;
		}
		/**
		* Given a fully resolved tag, returns its printable string form,
		* taking into account current tag prefixes and defaults.
		*/
		tagString(tag) {
			for (const [handle, prefix] of Object.entries(this.tags)) if (tag.startsWith(prefix)) return handle + escapeTagName(tag.substring(prefix.length));
			return tag[0] === "!" ? tag : `!<${tag}>`;
		}
		toString(doc) {
			const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
			const tagEntries = Object.entries(this.tags);
			let tagNames;
			if (doc && tagEntries.length > 0 && isNode(doc.contents)) {
				const tags = {};
				visit$1(doc.contents, (_key, node) => {
					if (isNode(node) && node.tag) tags[node.tag] = true;
				});
				tagNames = Object.keys(tags);
			} else tagNames = [];
			for (const [handle, prefix] of tagEntries) {
				if (handle === "!!" && prefix === "tag:yaml.org,2002:") continue;
				if (!doc || tagNames.some((tn) => tn.startsWith(prefix))) lines.push(`%TAG ${handle} ${prefix}`);
			}
			return lines.join("\n");
		}
	};
	Directives.defaultYaml = {
		explicit: false,
		version: "1.2"
	};
	Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/anchors.js
/**
* Verify that the input string is a valid anchor.
*
* Will throw on errors.
*/
function anchorIsValid(anchor) {
	if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
		const msg = `Anchor must not contain whitespace or control characters: ${JSON.stringify(anchor)}`;
		throw new Error(msg);
	}
	return true;
}
function anchorNames(root) {
	const anchors = /* @__PURE__ */ new Set();
	visit$1(root, { Value(_key, node) {
		if (node.anchor) anchors.add(node.anchor);
	} });
	return anchors;
}
/** Find a new anchor name with the given `prefix` and a one-indexed suffix. */
function findNewAnchor(prefix, exclude) {
	for (let i = 1;; ++i) {
		const name = `${prefix}${i}`;
		if (!exclude.has(name)) return name;
	}
}
function createNodeAnchors(doc, prefix) {
	const aliasObjects = [];
	const sourceObjects = /* @__PURE__ */ new Map();
	let prevAnchors = null;
	return {
		onAnchor: (source) => {
			aliasObjects.push(source);
			prevAnchors ?? (prevAnchors = anchorNames(doc));
			const anchor = findNewAnchor(prefix, prevAnchors);
			prevAnchors.add(anchor);
			return anchor;
		},
		/**
		* With circular references, the source node is only resolved after all
		* of its child nodes are. This is why anchors are set only after all of
		* the nodes have been created.
		*/
		setAnchors: () => {
			for (const source of aliasObjects) {
				const ref = sourceObjects.get(source);
				if (typeof ref === "object" && ref.anchor && (isScalar$1(ref.node) || isCollection$1(ref.node))) ref.node.anchor = ref.anchor;
				else {
					const error = /* @__PURE__ */ new Error("Failed to resolve repeated object (this should not happen)");
					error.source = source;
					throw error;
				}
			}
		},
		sourceObjects
	};
}
var init_anchors = __esmMin((() => {
	init_identity();
	init_visit();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/applyReviver.js
/**
* Applies the JSON.parse reviver algorithm as defined in the ECMA-262 spec,
* in section 24.5.1.1 "Runtime Semantics: InternalizeJSONProperty" of the
* 2021 edition: https://tc39.es/ecma262/#sec-json.parse
*
* Includes extensions for handling Map and Set objects.
*/
function applyReviver(reviver, obj, key, val) {
	if (val && typeof val === "object") {
		if (Array.isArray(val)) for (let i = 0, len = val.length; i < len; ++i) {
			const v0 = val[i];
			const v1 = applyReviver(reviver, val, String(i), v0);
			if (v1 === void 0) delete val[i];
			else if (v1 !== v0) val[i] = v1;
		}
		else if (val instanceof Map) for (const k of Array.from(val.keys())) {
			const v0 = val.get(k);
			const v1 = applyReviver(reviver, val, k, v0);
			if (v1 === void 0) val.delete(k);
			else if (v1 !== v0) val.set(k, v1);
		}
		else if (val instanceof Set) for (const v0 of Array.from(val)) {
			const v1 = applyReviver(reviver, val, v0, v0);
			if (v1 === void 0) val.delete(v0);
			else if (v1 !== v0) {
				val.delete(v0);
				val.add(v1);
			}
		}
		else for (const [k, v0] of Object.entries(val)) {
			const v1 = applyReviver(reviver, val, k, v0);
			if (v1 === void 0) delete val[k];
			else if (v1 !== v0) val[k] = v1;
		}
	}
	return reviver.call(obj, key, val);
}
var init_applyReviver = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/toJS.js
/**
* Recursively convert any node or its contents to native JavaScript
*
* @param value - The input value
* @param arg - If `value` defines a `toJSON()` method, use this
*   as its first argument
* @param ctx - Conversion context, originally set in Document#toJS(). If
*   `{ keep: true }` is not set, output should be suitable for JSON
*   stringification.
*/
function toJS(value, arg, ctx) {
	if (Array.isArray(value)) return value.map((v, i) => toJS(v, String(i), ctx));
	if (value && typeof value.toJSON === "function") {
		if (!ctx || !hasAnchor(value)) return value.toJSON(arg, ctx);
		const data = {
			aliasCount: 0,
			count: 1,
			res: void 0
		};
		ctx.anchors.set(value, data);
		ctx.onCreate = (res) => {
			data.res = res;
			delete ctx.onCreate;
		};
		const res = value.toJSON(arg, ctx);
		if (ctx.onCreate) ctx.onCreate(res);
		return res;
	}
	if (typeof value === "bigint" && !ctx?.keep) return Number(value);
	return value;
}
var init_toJS = __esmMin((() => {
	init_identity();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Node.js
var NodeBase;
var init_Node = __esmMin((() => {
	init_applyReviver();
	init_identity();
	init_toJS();
	NodeBase = class {
		constructor(type) {
			Object.defineProperty(this, NODE_TYPE, { value: type });
		}
		/** Create a copy of this node.  */
		clone() {
			const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
			if (this.range) copy.range = this.range.slice();
			return copy;
		}
		/** A plain JavaScript representation of this node. */
		toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
			if (!isDocument(doc)) throw new TypeError("A document argument is required");
			const ctx = {
				anchors: /* @__PURE__ */ new Map(),
				doc,
				keep: true,
				mapAsMap: mapAsMap === true,
				mapKeyWarned: false,
				maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
			};
			const res = toJS(this, "", ctx);
			if (typeof onAnchor === "function") for (const { count, res } of ctx.anchors.values()) onAnchor(res, count);
			return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Alias.js
function getAliasCount(doc, node, anchors) {
	if (isAlias(node)) {
		const source = node.resolve(doc);
		const anchor = anchors && source && anchors.get(source);
		return anchor ? anchor.count * anchor.aliasCount : 0;
	} else if (isCollection$1(node)) {
		let count = 0;
		for (const item of node.items) {
			const c = getAliasCount(doc, item, anchors);
			if (c > count) count = c;
		}
		return count;
	} else if (isPair(node)) {
		const kc = getAliasCount(doc, node.key, anchors);
		const vc = getAliasCount(doc, node.value, anchors);
		return Math.max(kc, vc);
	}
	return 1;
}
var Alias;
var init_Alias = __esmMin((() => {
	init_anchors();
	init_visit();
	init_identity();
	init_Node();
	init_toJS();
	Alias = class extends NodeBase {
		constructor(source) {
			super(ALIAS);
			this.source = source;
			Object.defineProperty(this, "tag", { set() {
				throw new Error("Alias nodes cannot have tags");
			} });
		}
		/**
		* Resolve the value of this alias within `doc`, finding the last
		* instance of the `source` anchor before this node.
		*/
		resolve(doc, ctx) {
			if (ctx?.maxAliasCount === 0) throw new ReferenceError("Alias resolution is disabled");
			let nodes;
			if (ctx?.aliasResolveCache) nodes = ctx.aliasResolveCache;
			else {
				nodes = [];
				visit$1(doc, { Node: (_key, node) => {
					if (isAlias(node) || hasAnchor(node)) nodes.push(node);
				} });
				if (ctx) ctx.aliasResolveCache = nodes;
			}
			let found = void 0;
			for (const node of nodes) {
				if (node === this) break;
				if (node.anchor === this.source) found = node;
			}
			if (found && ctx) {
				const { anchors, doc, maxAliasCount } = ctx;
				let data = anchors.get(found);
				if (!data) {
					toJS(found, null, ctx);
					data = anchors.get(found);
				}
				/* istanbul ignore if */
				if (data?.res === void 0) throw new ReferenceError("This should not happen: Alias anchor was not resolved?");
				if (maxAliasCount >= 0) {
					data.count += 1;
					if (data.aliasCount === 0) data.aliasCount = getAliasCount(doc, found, anchors);
					if (data.count * data.aliasCount > maxAliasCount) throw new ReferenceError("Excessive alias count indicates a resource exhaustion attack");
				}
			}
			return found;
		}
		toJSON(_arg, ctx) {
			if (!ctx) return { source: this.source };
			const source = this.resolve(ctx.doc, ctx);
			if (!source) {
				const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
				throw new ReferenceError(msg);
			}
			return ctx.anchors.get(source).res;
		}
		toString(ctx, _onComment, _onChompKeep) {
			const src = `*${this.source}`;
			if (ctx) {
				anchorIsValid(this.source);
				if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
					const msg = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
					throw new Error(msg);
				}
				if (ctx.implicitKey) return `${src} `;
			}
			return src;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Scalar.js
var isScalarValue, Scalar;
var init_Scalar = __esmMin((() => {
	init_identity();
	init_Node();
	init_toJS();
	isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
	Scalar = class extends NodeBase {
		constructor(value) {
			super(SCALAR$1);
			this.value = value;
		}
		toJSON(arg, ctx) {
			return ctx?.keep ? this.value : toJS(this.value, arg, ctx);
		}
		toString() {
			return String(this.value);
		}
	};
	Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
	Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
	Scalar.PLAIN = "PLAIN";
	Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
	Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/createNode.js
function findTagObject(value, tagName, tags) {
	if (tagName) {
		const match = tags.filter((t) => t.tag === tagName);
		const tagObj = match.find((t) => !t.format) ?? match[0];
		if (!tagObj) throw new Error(`Tag ${tagName} not found`);
		return tagObj;
	}
	return tags.find((t) => t.identify?.(value) && !t.format);
}
function createNode(value, tagName, ctx) {
	if (isDocument(value)) value = value.contents;
	if (isNode(value)) return value;
	if (isPair(value)) {
		const map = ctx.schema[MAP].createNode?.(ctx.schema, null, ctx);
		map.items.push(value);
		return map;
	}
	if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) value = value.valueOf();
	const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
	let ref = void 0;
	if (aliasDuplicateObjects && value && typeof value === "object") {
		ref = sourceObjects.get(value);
		if (ref) {
			ref.anchor ?? (ref.anchor = onAnchor(value));
			return new Alias(ref.anchor);
		} else {
			ref = {
				anchor: null,
				node: null
			};
			sourceObjects.set(value, ref);
		}
	}
	if (tagName?.startsWith("!!")) tagName = defaultTagPrefix + tagName.slice(2);
	let tagObj = findTagObject(value, tagName, schema.tags);
	if (!tagObj) {
		if (value && typeof value.toJSON === "function") value = value.toJSON();
		if (!value || typeof value !== "object") {
			const node = new Scalar(value);
			if (ref) ref.node = node;
			return node;
		}
		tagObj = value instanceof Map ? schema[MAP] : Symbol.iterator in Object(value) ? schema[SEQ] : schema[MAP];
	}
	if (onTagObj) {
		onTagObj(tagObj);
		delete ctx.onTagObj;
	}
	const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar(value);
	if (tagName) node.tag = tagName;
	else if (!tagObj.default) node.tag = tagObj.tag;
	if (ref) ref.node = node;
	return node;
}
var defaultTagPrefix;
var init_createNode = __esmMin((() => {
	init_Alias();
	init_identity();
	init_Scalar();
	defaultTagPrefix = "tag:yaml.org,2002:";
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Collection.js
function collectionFromPath(schema, path, value) {
	let v = value;
	for (let i = path.length - 1; i >= 0; --i) {
		const k = path[i];
		if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
			const a = [];
			a[k] = v;
			v = a;
		} else v = /* @__PURE__ */ new Map([[k, v]]);
	}
	return createNode(v, void 0, {
		aliasDuplicateObjects: false,
		keepUndefined: false,
		onAnchor: () => {
			throw new Error("This should not happen, please report a bug.");
		},
		schema,
		sourceObjects: /* @__PURE__ */ new Map()
	});
}
var isEmptyPath, Collection;
var init_Collection = __esmMin((() => {
	init_createNode();
	init_identity();
	init_Node();
	isEmptyPath = (path) => path == null || typeof path === "object" && !!path[Symbol.iterator]().next().done;
	Collection = class extends NodeBase {
		constructor(type, schema) {
			super(type);
			Object.defineProperty(this, "schema", {
				value: schema,
				configurable: true,
				enumerable: false,
				writable: true
			});
		}
		/**
		* Create a copy of this collection.
		*
		* @param schema - If defined, overwrites the original's schema
		*/
		clone(schema) {
			const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
			if (schema) copy.schema = schema;
			copy.items = copy.items.map((it) => isNode(it) || isPair(it) ? it.clone(schema) : it);
			if (this.range) copy.range = this.range.slice();
			return copy;
		}
		/**
		* Adds a value to the collection. For `!!map` and `!!omap` the value must
		* be a Pair instance or a `{ key, value }` object, which may not have a key
		* that already exists in the map.
		*/
		addIn(path, value) {
			if (isEmptyPath(path)) this.add(value);
			else {
				const [key, ...rest] = path;
				const node = this.get(key, true);
				if (isCollection$1(node)) node.addIn(rest, value);
				else if (node === void 0 && this.schema) this.set(key, collectionFromPath(this.schema, rest, value));
				else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
			}
		}
		/**
		* Removes a value from the collection.
		* @returns `true` if the item was found and removed.
		*/
		deleteIn(path) {
			const [key, ...rest] = path;
			if (rest.length === 0) return this.delete(key);
			const node = this.get(key, true);
			if (isCollection$1(node)) return node.deleteIn(rest);
			else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
		}
		/**
		* Returns item at `key`, or `undefined` if not found. By default unwraps
		* scalar values from their surrounding node; to disable set `keepScalar` to
		* `true` (collections are always returned intact).
		*/
		getIn(path, keepScalar) {
			const [key, ...rest] = path;
			const node = this.get(key, true);
			if (rest.length === 0) return !keepScalar && isScalar$1(node) ? node.value : node;
			else return isCollection$1(node) ? node.getIn(rest, keepScalar) : void 0;
		}
		hasAllNullValues(allowScalar) {
			return this.items.every((node) => {
				if (!isPair(node)) return false;
				const n = node.value;
				return n == null || allowScalar && isScalar$1(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
			});
		}
		/**
		* Checks if the collection includes a value with the key `key`.
		*/
		hasIn(path) {
			const [key, ...rest] = path;
			if (rest.length === 0) return this.has(key);
			const node = this.get(key, true);
			return isCollection$1(node) ? node.hasIn(rest) : false;
		}
		/**
		* Sets a value in this collection. For `!!set`, `value` needs to be a
		* boolean to add/remove the item from the set.
		*/
		setIn(path, value) {
			const [key, ...rest] = path;
			if (rest.length === 0) this.set(key, value);
			else {
				const node = this.get(key, true);
				if (isCollection$1(node)) node.setIn(rest, value);
				else if (node === void 0 && this.schema) this.set(key, collectionFromPath(this.schema, rest, value));
				else throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
			}
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyComment.js
function indentComment(comment, indent) {
	if (/^\n+$/.test(comment)) return comment.substring(1);
	return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
}
var stringifyComment, lineComment;
var init_stringifyComment = __esmMin((() => {
	stringifyComment = (str) => str.replace(/^(?!$)(?: $)?/gm, "#");
	lineComment = (str, indent, comment) => str.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str.endsWith(" ") ? "" : " ") + comment;
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/foldFlowLines.js
/**
* Tries to keep input at up to `lineWidth` characters, splitting only on spaces
* not followed by newlines or spaces unless `mode` is `'quoted'`. Lines are
* terminated with `\n` and started with `indent`.
*/
function foldFlowLines(text, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
	if (!lineWidth || lineWidth < 0) return text;
	if (lineWidth < minContentWidth) minContentWidth = 0;
	const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
	if (text.length <= endStep) return text;
	const folds = [];
	const escapedFolds = {};
	let end = lineWidth - indent.length;
	if (typeof indentAtStart === "number") {
		if (indentAtStart > lineWidth - Math.max(2, minContentWidth)) folds.push(0);
		else end = lineWidth - indentAtStart;
	}
	let split = void 0;
	let prev = void 0;
	let overflow = false;
	let i = -1;
	let escStart = -1;
	let escEnd = -1;
	if (mode === "block") {
		i = consumeMoreIndentedLines(text, i, indent.length);
		if (i !== -1) end = i + endStep;
	}
	for (let ch; ch = text[i += 1];) {
		if (mode === "quoted" && ch === "\\") {
			escStart = i;
			switch (text[i + 1]) {
				case "x":
					i += 3;
					break;
				case "u":
					i += 5;
					break;
				case "U":
					i += 9;
					break;
				default: i += 1;
			}
			escEnd = i;
		}
		if (ch === "\n") {
			if (mode === "block") i = consumeMoreIndentedLines(text, i, indent.length);
			end = i + indent.length + endStep;
			split = void 0;
		} else {
			if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
				const next = text[i + 1];
				if (next && next !== " " && next !== "\n" && next !== "	") split = i;
			}
			if (i >= end) {
				if (split) {
					folds.push(split);
					end = split + endStep;
					split = void 0;
				} else if (mode === "quoted") {
					while (prev === " " || prev === "	") {
						prev = ch;
						ch = text[i += 1];
						overflow = true;
					}
					const j = i > escEnd + 1 ? i - 2 : escStart - 1;
					if (escapedFolds[j]) return text;
					folds.push(j);
					escapedFolds[j] = true;
					end = j + endStep;
					split = void 0;
				} else overflow = true;
			}
		}
		prev = ch;
	}
	if (overflow && onOverflow) onOverflow();
	if (folds.length === 0) return text;
	if (onFold) onFold();
	let res = text.slice(0, folds[0]);
	for (let i = 0; i < folds.length; ++i) {
		const fold = folds[i];
		const end = folds[i + 1] || text.length;
		if (fold === 0) res = `\n${indent}${text.slice(0, end)}`;
		else {
			if (mode === "quoted" && escapedFolds[fold]) res += `${text[fold]}\\`;
			res += `\n${indent}${text.slice(fold + 1, end)}`;
		}
	}
	return res;
}
/**
* Presumes `i + 1` is at the start of a line
* @returns index of last newline in more-indented block
*/
function consumeMoreIndentedLines(text, i, indent) {
	let end = i;
	let start = i + 1;
	let ch = text[start];
	while (ch === " " || ch === "	") if (i < start + indent) ch = text[++i];
	else {
		do
			ch = text[++i];
		while (ch && ch !== "\n");
		end = i;
		start = i + 1;
		ch = text[start];
	}
	return end;
}
var FOLD_FLOW, FOLD_BLOCK, FOLD_QUOTED;
var init_foldFlowLines = __esmMin((() => {
	FOLD_FLOW = "flow";
	FOLD_BLOCK = "block";
	FOLD_QUOTED = "quoted";
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyString.js
function lineLengthOverLimit(str, lineWidth, indentLength) {
	if (!lineWidth || lineWidth < 0) return false;
	const limit = lineWidth - indentLength;
	const strLen = str.length;
	if (strLen <= limit) return false;
	for (let i = 0, start = 0; i < strLen; ++i) if (str[i] === "\n") {
		if (i - start > limit) return true;
		start = i + 1;
		if (strLen - start <= limit) return false;
	}
	return true;
}
function doubleQuotedString(value, ctx) {
	const json = JSON.stringify(value);
	if (ctx.options.doubleQuotedAsJSON) return json;
	const { implicitKey } = ctx;
	const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
	const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
	let str = "";
	let start = 0;
	for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
		if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
			str += json.slice(start, i) + "\\ ";
			i += 1;
			start = i;
			ch = "\\";
		}
		if (ch === "\\") switch (json[i + 1]) {
			case "u":
				{
					str += json.slice(start, i);
					const code = json.substr(i + 2, 4);
					switch (code) {
						case "0000":
							str += "\\0";
							break;
						case "0007":
							str += "\\a";
							break;
						case "000b":
							str += "\\v";
							break;
						case "001b":
							str += "\\e";
							break;
						case "0085":
							str += "\\N";
							break;
						case "00a0":
							str += "\\_";
							break;
						case "2028":
							str += "\\L";
							break;
						case "2029":
							str += "\\P";
							break;
						default: if (code.substr(0, 2) === "00") str += "\\x" + code.substr(2);
						else str += json.substr(i, 6);
					}
					i += 5;
					start = i + 1;
				}
				break;
			case "n":
				if (implicitKey || json[i + 2] === "\"" || json.length < minMultiLineLength) i += 1;
				else {
					str += json.slice(start, i) + "\n\n";
					while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== "\"") {
						str += "\n";
						i += 2;
					}
					str += indent;
					if (json[i + 2] === " ") str += "\\";
					i += 1;
					start = i + 1;
				}
				break;
			default: i += 1;
		}
	}
	str = start ? str + json.slice(start) : json;
	return implicitKey ? str : foldFlowLines(str, indent, FOLD_QUOTED, getFoldOptions(ctx, false));
}
function singleQuotedString(value, ctx) {
	if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value)) return doubleQuotedString(value, ctx);
	const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
	const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&\n${indent}`) + "'";
	return ctx.implicitKey ? res : foldFlowLines(res, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function quotedString(value, ctx) {
	const { singleQuote } = ctx.options;
	let qs;
	if (singleQuote === false) qs = doubleQuotedString;
	else {
		const hasDouble = value.includes("\"");
		const hasSingle = value.includes("'");
		if (hasDouble && !hasSingle) qs = singleQuotedString;
		else if (hasSingle && !hasDouble) qs = doubleQuotedString;
		else qs = singleQuote ? singleQuotedString : doubleQuotedString;
	}
	return qs(value, ctx);
}
function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
	const { blockQuote, commentString, lineWidth } = ctx.options;
	if (!blockQuote || /\n[\t ]+$/.test(value)) return quotedString(value, ctx);
	const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
	const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.BLOCK_FOLDED ? false : type === Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
	if (!value) return literal ? "|\n" : ">\n";
	let chomp;
	let endStart;
	for (endStart = value.length; endStart > 0; --endStart) {
		const ch = value[endStart - 1];
		if (ch !== "\n" && ch !== "	" && ch !== " ") break;
	}
	let end = value.substring(endStart);
	const endNlPos = end.indexOf("\n");
	if (endNlPos === -1) chomp = "-";
	else if (value === end || endNlPos !== end.length - 1) {
		chomp = "+";
		if (onChompKeep) onChompKeep();
	} else chomp = "";
	if (end) {
		value = value.slice(0, -end.length);
		if (end[end.length - 1] === "\n") end = end.slice(0, -1);
		end = end.replace(blockEndNewlines, `$&${indent}`);
	}
	let startWithSpace = false;
	let startEnd;
	let startNlPos = -1;
	for (startEnd = 0; startEnd < value.length; ++startEnd) {
		const ch = value[startEnd];
		if (ch === " ") startWithSpace = true;
		else if (ch === "\n") startNlPos = startEnd;
		else break;
	}
	let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
	if (start) {
		value = value.substring(start.length);
		start = start.replace(/\n+/g, `$&${indent}`);
	}
	let header = (startWithSpace ? indent ? "2" : "1" : "") + chomp;
	if (comment) {
		header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
		if (onComment) onComment();
	}
	if (!literal) {
		const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
		let literalFallback = false;
		const foldOptions = getFoldOptions(ctx, true);
		if (blockQuote !== "folded" && type !== Scalar.BLOCK_FOLDED) foldOptions.onOverflow = () => {
			literalFallback = true;
		};
		const body = foldFlowLines(`${start}${foldedValue}${end}`, indent, FOLD_BLOCK, foldOptions);
		if (!literalFallback) return `>${header}\n${indent}${body}`;
	}
	value = value.replace(/\n+/g, `$&${indent}`);
	return `|${header}\n${indent}${start}${value}${end}`;
}
function plainString(item, ctx, onComment, onChompKeep) {
	const { type, value } = item;
	const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
	if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) return quotedString(value, ctx);
	if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
	if (!implicitKey && !inFlow && type !== Scalar.PLAIN && value.includes("\n")) return blockString(item, ctx, onComment, onChompKeep);
	if (containsDocumentMarker(value)) {
		if (indent === "") {
			ctx.forceBlockIndent = true;
			return blockString(item, ctx, onComment, onChompKeep);
		} else if (implicitKey && indent === indentStep) return quotedString(value, ctx);
	}
	const str = value.replace(/\n+/g, `$&\n${indent}`);
	if (actualString) {
		const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str);
		const { compat, tags } = ctx.doc.schema;
		if (tags.some(test) || compat?.some(test)) return quotedString(value, ctx);
	}
	return implicitKey ? str : foldFlowLines(str, indent, FOLD_FLOW, getFoldOptions(ctx, false));
}
function stringifyString(item, ctx, onComment, onChompKeep) {
	const { implicitKey, inFlow } = ctx;
	const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
	let { type } = item;
	if (type !== Scalar.QUOTE_DOUBLE) {
		if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value)) type = Scalar.QUOTE_DOUBLE;
	}
	const _stringify = (_type) => {
		switch (_type) {
			case Scalar.BLOCK_FOLDED:
			case Scalar.BLOCK_LITERAL: return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
			case Scalar.QUOTE_DOUBLE: return doubleQuotedString(ss.value, ctx);
			case Scalar.QUOTE_SINGLE: return singleQuotedString(ss.value, ctx);
			case Scalar.PLAIN: return plainString(ss, ctx, onComment, onChompKeep);
			default: return null;
		}
	};
	let res = _stringify(type);
	if (res === null) {
		const { defaultKeyType, defaultStringType } = ctx.options;
		const t = implicitKey && defaultKeyType || defaultStringType;
		res = _stringify(t);
		if (res === null) throw new Error(`Unsupported default string type ${t}`);
	}
	return res;
}
var getFoldOptions, containsDocumentMarker, blockEndNewlines;
var init_stringifyString = __esmMin((() => {
	init_Scalar();
	init_foldFlowLines();
	getFoldOptions = (ctx, isBlock) => ({
		indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
		lineWidth: ctx.options.lineWidth,
		minContentWidth: ctx.options.minContentWidth
	});
	containsDocumentMarker = (str) => /^(%|---|\.\.\.)/m.test(str);
	try {
		blockEndNewlines = /* @__PURE__ */ new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
	} catch {
		blockEndNewlines = /\n+(?!\n|$)/g;
	}
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringify.js
function createStringifyContext(doc, options) {
	const opt = Object.assign({
		blockQuote: true,
		commentString: stringifyComment,
		defaultKeyType: null,
		defaultStringType: "PLAIN",
		directives: null,
		doubleQuotedAsJSON: false,
		doubleQuotedMinMultiLineLength: 40,
		falseStr: "false",
		flowCollectionPadding: true,
		indentSeq: true,
		lineWidth: 80,
		minContentWidth: 20,
		nullStr: "null",
		simpleKeys: false,
		singleQuote: null,
		trailingComma: false,
		trueStr: "true",
		verifyAliasOrder: true
	}, doc.schema.toStringOptions, options);
	let inFlow;
	switch (opt.collectionStyle) {
		case "block":
			inFlow = false;
			break;
		case "flow":
			inFlow = true;
			break;
		default: inFlow = null;
	}
	return {
		anchors: /* @__PURE__ */ new Set(),
		doc,
		flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
		indent: "",
		indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
		inFlow,
		options: opt
	};
}
function getTagObject(tags, item) {
	if (item.tag) {
		const match = tags.filter((t) => t.tag === item.tag);
		if (match.length > 0) return match.find((t) => t.format === item.format) ?? match[0];
	}
	let tagObj = void 0;
	let obj;
	if (isScalar$1(item)) {
		obj = item.value;
		let match = tags.filter((t) => t.identify?.(obj));
		if (match.length > 1) {
			const testMatch = match.filter((t) => t.test);
			if (testMatch.length > 0) match = testMatch;
		}
		tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
	} else {
		obj = item;
		tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
	}
	if (!tagObj) {
		const name = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
		throw new Error(`Tag not resolved for ${name} value`);
	}
	return tagObj;
}
function stringifyProps(node, tagObj, { anchors, doc }) {
	if (!doc.directives) return "";
	const props = [];
	const anchor = (isScalar$1(node) || isCollection$1(node)) && node.anchor;
	if (anchor && anchorIsValid(anchor)) {
		anchors.add(anchor);
		props.push(`&${anchor}`);
	}
	const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
	if (tag) props.push(doc.directives.tagString(tag));
	return props.join(" ");
}
function stringify$4(item, ctx, onComment, onChompKeep) {
	if (isPair(item)) return item.toString(ctx, onComment, onChompKeep);
	if (isAlias(item)) {
		if (ctx.doc.directives) return item.toString(ctx);
		if (ctx.resolvedAliases?.has(item)) throw new TypeError(`Cannot stringify circular structure without alias nodes`);
		else {
			if (ctx.resolvedAliases) ctx.resolvedAliases.add(item);
			else ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
			item = item.resolve(ctx.doc);
		}
	}
	let tagObj = void 0;
	const node = isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
	tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
	const props = stringifyProps(node, tagObj, ctx);
	if (props.length > 0) ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
	const str = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : isScalar$1(node) ? stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
	if (!props) return str;
	return isScalar$1(node) || str[0] === "{" || str[0] === "[" ? `${props} ${str}` : `${props}\n${ctx.indent}${str}`;
}
var init_stringify = __esmMin((() => {
	init_anchors();
	init_identity();
	init_stringifyComment();
	init_stringifyString();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyPair.js
function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
	const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
	let keyComment = isNode(key) && key.comment || null;
	if (simpleKeys) {
		if (keyComment) throw new Error("With simple keys, key nodes cannot have comments");
		if (isCollection$1(key) || !isNode(key) && typeof key === "object") throw new Error("With simple keys, collection cannot be used as a key value");
	}
	let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || isCollection$1(key) || (isScalar$1(key) ? key.type === Scalar.BLOCK_FOLDED || key.type === Scalar.BLOCK_LITERAL : typeof key === "object"));
	ctx = Object.assign({}, ctx, {
		allNullValues: false,
		implicitKey: !explicitKey && (simpleKeys || !allNullValues),
		indent: indent + indentStep
	});
	let keyCommentDone = false;
	let chompKeep = false;
	let str = stringify$4(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
	if (!explicitKey && !ctx.inFlow && str.length > 1024) {
		if (simpleKeys) throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
		explicitKey = true;
	}
	if (ctx.inFlow) {
		if (allNullValues || value == null) {
			if (keyCommentDone && onComment) onComment();
			return str === "" ? "?" : explicitKey ? `? ${str}` : str;
		}
	} else if (allNullValues && !simpleKeys || value == null && explicitKey) {
		str = `? ${str}`;
		if (keyComment && !keyCommentDone) str += lineComment(str, ctx.indent, commentString(keyComment));
		else if (chompKeep && onChompKeep) onChompKeep();
		return str;
	}
	if (keyCommentDone) keyComment = null;
	if (explicitKey) {
		if (keyComment) str += lineComment(str, ctx.indent, commentString(keyComment));
		str = `? ${str}\n${indent}:`;
	} else {
		str = `${str}:`;
		if (keyComment) str += lineComment(str, ctx.indent, commentString(keyComment));
	}
	let vsb, vcb, valueComment;
	if (isNode(value)) {
		vsb = !!value.spaceBefore;
		vcb = value.commentBefore;
		valueComment = value.comment;
	} else {
		vsb = false;
		vcb = null;
		valueComment = null;
		if (value && typeof value === "object") value = doc.createNode(value);
	}
	ctx.implicitKey = false;
	if (!explicitKey && !keyComment && isScalar$1(value)) ctx.indentAtStart = str.length + 1;
	chompKeep = false;
	if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && isSeq(value) && !value.flow && !value.tag && !value.anchor) ctx.indent = ctx.indent.substring(2);
	let valueCommentDone = false;
	const valueStr = stringify$4(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
	let ws = " ";
	if (keyComment || vsb || vcb) {
		ws = vsb ? "\n" : "";
		if (vcb) {
			const cs = commentString(vcb);
			ws += `\n${indentComment(cs, ctx.indent)}`;
		}
		if (valueStr === "" && !ctx.inFlow) {
			if (ws === "\n" && valueComment) ws = "\n\n";
		} else ws += `\n${ctx.indent}`;
	} else if (!explicitKey && isCollection$1(value)) {
		const vs0 = valueStr[0];
		const nl0 = valueStr.indexOf("\n");
		const hasNewline = nl0 !== -1;
		const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
		if (hasNewline || !flow) {
			let hasPropsLine = false;
			if (hasNewline && (vs0 === "&" || vs0 === "!")) {
				let sp0 = valueStr.indexOf(" ");
				if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") sp0 = valueStr.indexOf(" ", sp0 + 1);
				if (sp0 === -1 || nl0 < sp0) hasPropsLine = true;
			}
			if (!hasPropsLine) ws = `\n${ctx.indent}`;
		}
	} else if (valueStr === "" || valueStr[0] === "\n") ws = "";
	str += ws + valueStr;
	if (ctx.inFlow) {
		if (valueCommentDone && onComment) onComment();
	} else if (valueComment && !valueCommentDone) str += lineComment(str, ctx.indent, commentString(valueComment));
	else if (chompKeep && onChompKeep) onChompKeep();
	return str;
}
var init_stringifyPair = __esmMin((() => {
	init_identity();
	init_Scalar();
	init_stringify();
	init_stringifyComment();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/log.js
function debug$1(logLevel, ...messages) {
	if (logLevel === "debug") console.log(...messages);
}
function warn(logLevel, warning) {
	if (logLevel === "debug" || logLevel === "warn") console.warn(warning);
}
var init_log = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/merge.js
function addMergeToJSMap(ctx, map, value) {
	const source = resolveAliasValue(ctx, value);
	if (isSeq(source)) for (const it of source.items) mergeValue(ctx, map, it);
	else if (Array.isArray(source)) for (const it of source) mergeValue(ctx, map, it);
	else mergeValue(ctx, map, source);
}
function mergeValue(ctx, map, value) {
	const source = resolveAliasValue(ctx, value);
	if (!isMap(source)) throw new Error("Merge sources must be maps or map aliases");
	const srcMap = source.toJSON(null, ctx, Map);
	for (const [key, value] of srcMap) if (map instanceof Map) {
		if (!map.has(key)) map.set(key, value);
	} else if (map instanceof Set) map.add(key);
	else if (!Object.prototype.hasOwnProperty.call(map, key)) Object.defineProperty(map, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
	return map;
}
function resolveAliasValue(ctx, value) {
	return ctx && isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
}
var MERGE_KEY, merge, isMergeKey;
var init_merge = __esmMin((() => {
	init_identity();
	init_Scalar();
	MERGE_KEY = "<<";
	merge = {
		identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
		default: "key",
		tag: "tag:yaml.org,2002:merge",
		test: /^<<$/,
		resolve: () => Object.assign(new Scalar(Symbol(MERGE_KEY)), { addToJSMap: addMergeToJSMap }),
		stringify: () => MERGE_KEY
	};
	isMergeKey = (ctx, key) => (merge.identify(key) || isScalar$1(key) && (!key.type || key.type === Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/addPairToJSMap.js
function addPairToJSMap(ctx, map, { key, value }) {
	if (isNode(key) && key.addToJSMap) key.addToJSMap(ctx, map, value);
	else if (isMergeKey(ctx, key)) addMergeToJSMap(ctx, map, value);
	else {
		const jsKey = toJS(key, "", ctx);
		if (map instanceof Map) map.set(jsKey, toJS(value, jsKey, ctx));
		else if (map instanceof Set) map.add(jsKey);
		else {
			const stringKey = stringifyKey(key, jsKey, ctx);
			const jsValue = toJS(value, stringKey, ctx);
			if (stringKey in map) Object.defineProperty(map, stringKey, {
				value: jsValue,
				writable: true,
				enumerable: true,
				configurable: true
			});
			else map[stringKey] = jsValue;
		}
	}
	return map;
}
function stringifyKey(key, jsKey, ctx) {
	if (jsKey === null) return "";
	if (typeof jsKey !== "object") return String(jsKey);
	if (isNode(key) && ctx?.doc) {
		const strCtx = createStringifyContext(ctx.doc, {});
		strCtx.anchors = /* @__PURE__ */ new Set();
		for (const node of ctx.anchors.keys()) strCtx.anchors.add(node.anchor);
		strCtx.inFlow = true;
		strCtx.inStringifyKey = true;
		const strKey = key.toString(strCtx);
		if (!ctx.mapKeyWarned) {
			let jsonStr = JSON.stringify(strKey);
			if (jsonStr.length > 40) jsonStr = jsonStr.substring(0, 36) + "...\"";
			warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
			ctx.mapKeyWarned = true;
		}
		return strKey;
	}
	return JSON.stringify(jsKey);
}
var init_addPairToJSMap = __esmMin((() => {
	init_log();
	init_merge();
	init_stringify();
	init_identity();
	init_toJS();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/Pair.js
function createPair(key, value, ctx) {
	const k = createNode(key, void 0, ctx);
	const v = createNode(value, void 0, ctx);
	return new Pair(k, v);
}
var Pair;
var init_Pair = __esmMin((() => {
	init_createNode();
	init_stringifyPair();
	init_addPairToJSMap();
	init_identity();
	Pair = class Pair {
		constructor(key, value = null) {
			Object.defineProperty(this, NODE_TYPE, { value: PAIR });
			this.key = key;
			this.value = value;
		}
		clone(schema) {
			let { key, value } = this;
			if (isNode(key)) key = key.clone(schema);
			if (isNode(value)) value = value.clone(schema);
			return new Pair(key, value);
		}
		toJSON(_, ctx) {
			return addPairToJSMap(ctx, ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {}, this);
		}
		toString(ctx, onComment, onChompKeep) {
			return ctx?.doc ? stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyCollection.js
function stringifyCollection(collection, ctx, options) {
	return (ctx.inFlow ?? collection.flow ? stringifyFlowCollection : stringifyBlockCollection)(collection, ctx, options);
}
function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
	const { indent, options: { commentString } } = ctx;
	const itemCtx = Object.assign({}, ctx, {
		indent: itemIndent,
		type: null
	});
	let chompKeep = false;
	const lines = [];
	for (let i = 0; i < items.length; ++i) {
		const item = items[i];
		let comment = null;
		if (isNode(item)) {
			if (!chompKeep && item.spaceBefore) lines.push("");
			addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
			if (item.comment) comment = item.comment;
		} else if (isPair(item)) {
			const ik = isNode(item.key) ? item.key : null;
			if (ik) {
				if (!chompKeep && ik.spaceBefore) lines.push("");
				addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
			}
		}
		chompKeep = false;
		let str = stringify$4(item, itemCtx, () => comment = null, () => chompKeep = true);
		if (comment) str += lineComment(str, itemIndent, commentString(comment));
		if (chompKeep && comment) chompKeep = false;
		lines.push(blockItemPrefix + str);
	}
	let str;
	if (lines.length === 0) str = flowChars.start + flowChars.end;
	else {
		str = lines[0];
		for (let i = 1; i < lines.length; ++i) {
			const line = lines[i];
			str += line ? `\n${indent}${line}` : "\n";
		}
	}
	if (comment) {
		str += "\n" + indentComment(commentString(comment), indent);
		if (onComment) onComment();
	} else if (chompKeep && onChompKeep) onChompKeep();
	return str;
}
function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
	const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
	itemIndent += indentStep;
	const itemCtx = Object.assign({}, ctx, {
		indent: itemIndent,
		inFlow: true,
		type: null
	});
	let reqNewline = false;
	let linesAtValue = 0;
	const lines = [];
	for (let i = 0; i < items.length; ++i) {
		const item = items[i];
		let comment = null;
		if (isNode(item)) {
			if (item.spaceBefore) lines.push("");
			addCommentBefore(ctx, lines, item.commentBefore, false);
			if (item.comment) comment = item.comment;
		} else if (isPair(item)) {
			const ik = isNode(item.key) ? item.key : null;
			if (ik) {
				if (ik.spaceBefore) lines.push("");
				addCommentBefore(ctx, lines, ik.commentBefore, false);
				if (ik.comment) reqNewline = true;
			}
			const iv = isNode(item.value) ? item.value : null;
			if (iv) {
				if (iv.comment) comment = iv.comment;
				if (iv.commentBefore) reqNewline = true;
			} else if (item.value == null && ik?.comment) comment = ik.comment;
		}
		if (comment) reqNewline = true;
		let str = stringify$4(item, itemCtx, () => comment = null);
		reqNewline || (reqNewline = lines.length > linesAtValue || str.includes("\n"));
		if (i < items.length - 1) str += ",";
		else if (ctx.options.trailingComma) {
			if (ctx.options.lineWidth > 0) reqNewline || (reqNewline = lines.reduce((sum, line) => sum + line.length + 2, 2) + (str.length + 2) > ctx.options.lineWidth);
			if (reqNewline) str += ",";
		}
		if (comment) str += lineComment(str, itemIndent, commentString(comment));
		lines.push(str);
		linesAtValue = lines.length;
	}
	const { start, end } = flowChars;
	if (lines.length === 0) return start + end;
	else {
		if (!reqNewline) {
			const len = lines.reduce((sum, line) => sum + line.length + 2, 2);
			reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
		}
		if (reqNewline) {
			let str = start;
			for (const line of lines) str += line ? `\n${indentStep}${indent}${line}` : "\n";
			return `${str}\n${indent}${end}`;
		} else return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
	}
}
function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
	if (comment && chompKeep) comment = comment.replace(/^\n+/, "");
	if (comment) {
		const ic = indentComment(commentString(comment), indent);
		lines.push(ic.trimStart());
	}
}
var init_stringifyCollection = __esmMin((() => {
	init_identity();
	init_stringify();
	init_stringifyComment();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/YAMLMap.js
function findPair(items, key) {
	const k = isScalar$1(key) ? key.value : key;
	for (const it of items) if (isPair(it)) {
		if (it.key === key || it.key === k) return it;
		if (isScalar$1(it.key) && it.key.value === k) return it;
	}
}
var YAMLMap;
var init_YAMLMap = __esmMin((() => {
	init_stringifyCollection();
	init_addPairToJSMap();
	init_Collection();
	init_identity();
	init_Pair();
	init_Scalar();
	YAMLMap = class extends Collection {
		static get tagName() {
			return "tag:yaml.org,2002:map";
		}
		constructor(schema) {
			super(MAP, schema);
			this.items = [];
		}
		/**
		* A generic collection parsing method that can be extended
		* to other node classes that inherit from YAMLMap
		*/
		static from(schema, obj, ctx) {
			const { keepUndefined, replacer } = ctx;
			const map = new this(schema);
			const add = (key, value) => {
				if (typeof replacer === "function") value = replacer.call(obj, key, value);
				else if (Array.isArray(replacer) && !replacer.includes(key)) return;
				if (value !== void 0 || keepUndefined) map.items.push(createPair(key, value, ctx));
			};
			if (obj instanceof Map) for (const [key, value] of obj) add(key, value);
			else if (obj && typeof obj === "object") for (const key of Object.keys(obj)) add(key, obj[key]);
			if (typeof schema.sortMapEntries === "function") map.items.sort(schema.sortMapEntries);
			return map;
		}
		/**
		* Adds a value to the collection.
		*
		* @param overwrite - If not set `true`, using a key that is already in the
		*   collection will throw. Otherwise, overwrites the previous value.
		*/
		add(pair, overwrite) {
			let _pair;
			if (isPair(pair)) _pair = pair;
			else if (!pair || typeof pair !== "object" || !("key" in pair)) _pair = new Pair(pair, pair?.value);
			else _pair = new Pair(pair.key, pair.value);
			const prev = findPair(this.items, _pair.key);
			const sortEntries = this.schema?.sortMapEntries;
			if (prev) {
				if (!overwrite) throw new Error(`Key ${_pair.key} already set`);
				if (isScalar$1(prev.value) && isScalarValue(_pair.value)) prev.value.value = _pair.value;
				else prev.value = _pair.value;
			} else if (sortEntries) {
				const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
				if (i === -1) this.items.push(_pair);
				else this.items.splice(i, 0, _pair);
			} else this.items.push(_pair);
		}
		delete(key) {
			const it = findPair(this.items, key);
			if (!it) return false;
			return this.items.splice(this.items.indexOf(it), 1).length > 0;
		}
		get(key, keepScalar) {
			const node = findPair(this.items, key)?.value;
			return (!keepScalar && isScalar$1(node) ? node.value : node) ?? void 0;
		}
		has(key) {
			return !!findPair(this.items, key);
		}
		set(key, value) {
			this.add(new Pair(key, value), true);
		}
		/**
		* @param ctx - Conversion context, originally set in Document#toJS()
		* @param {Class} Type - If set, forces the returned collection type
		* @returns Instance of Type, Map, or Object
		*/
		toJSON(_, ctx, Type) {
			const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
			if (ctx?.onCreate) ctx.onCreate(map);
			for (const item of this.items) addPairToJSMap(ctx, map, item);
			return map;
		}
		toString(ctx, onComment, onChompKeep) {
			if (!ctx) return JSON.stringify(this);
			for (const item of this.items) if (!isPair(item)) throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
			if (!ctx.allNullValues && this.hasAllNullValues(false)) ctx = Object.assign({}, ctx, { allNullValues: true });
			return stringifyCollection(this, ctx, {
				blockItemPrefix: "",
				flowChars: {
					start: "{",
					end: "}"
				},
				itemIndent: ctx.indent || "",
				onChompKeep,
				onComment
			});
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/map.js
var map;
var init_map = __esmMin((() => {
	init_identity();
	init_YAMLMap();
	map = {
		collection: "map",
		default: true,
		nodeClass: YAMLMap,
		tag: "tag:yaml.org,2002:map",
		resolve(map, onError) {
			if (!isMap(map)) onError("Expected a mapping for this tag");
			return map;
		},
		createNode: (schema, obj, ctx) => YAMLMap.from(schema, obj, ctx)
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/nodes/YAMLSeq.js
function asItemIndex(key) {
	let idx = isScalar$1(key) ? key.value : key;
	if (idx && typeof idx === "string") idx = Number(idx);
	return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
}
var YAMLSeq;
var init_YAMLSeq = __esmMin((() => {
	init_createNode();
	init_stringifyCollection();
	init_Collection();
	init_identity();
	init_Scalar();
	init_toJS();
	YAMLSeq = class extends Collection {
		static get tagName() {
			return "tag:yaml.org,2002:seq";
		}
		constructor(schema) {
			super(SEQ, schema);
			this.items = [];
		}
		add(value) {
			this.items.push(value);
		}
		/**
		* Removes a value from the collection.
		*
		* `key` must contain a representation of an integer for this to succeed.
		* It may be wrapped in a `Scalar`.
		*
		* @returns `true` if the item was found and removed.
		*/
		delete(key) {
			const idx = asItemIndex(key);
			if (typeof idx !== "number") return false;
			return this.items.splice(idx, 1).length > 0;
		}
		get(key, keepScalar) {
			const idx = asItemIndex(key);
			if (typeof idx !== "number") return void 0;
			const it = this.items[idx];
			return !keepScalar && isScalar$1(it) ? it.value : it;
		}
		/**
		* Checks if the collection includes a value with the key `key`.
		*
		* `key` must contain a representation of an integer for this to succeed.
		* It may be wrapped in a `Scalar`.
		*/
		has(key) {
			const idx = asItemIndex(key);
			return typeof idx === "number" && idx < this.items.length;
		}
		/**
		* Sets a value in this collection. For `!!set`, `value` needs to be a
		* boolean to add/remove the item from the set.
		*
		* If `key` does not contain a representation of an integer, this will throw.
		* It may be wrapped in a `Scalar`.
		*/
		set(key, value) {
			const idx = asItemIndex(key);
			if (typeof idx !== "number") throw new Error(`Expected a valid index, not ${key}.`);
			const prev = this.items[idx];
			if (isScalar$1(prev) && isScalarValue(value)) prev.value = value;
			else this.items[idx] = value;
		}
		toJSON(_, ctx) {
			const seq = [];
			if (ctx?.onCreate) ctx.onCreate(seq);
			let i = 0;
			for (const item of this.items) seq.push(toJS(item, String(i++), ctx));
			return seq;
		}
		toString(ctx, onComment, onChompKeep) {
			if (!ctx) return JSON.stringify(this);
			return stringifyCollection(this, ctx, {
				blockItemPrefix: "- ",
				flowChars: {
					start: "[",
					end: "]"
				},
				itemIndent: (ctx.indent || "") + "  ",
				onChompKeep,
				onComment
			});
		}
		static from(schema, obj, ctx) {
			const { replacer } = ctx;
			const seq = new this(schema);
			if (obj && Symbol.iterator in Object(obj)) {
				let i = 0;
				for (let it of obj) {
					if (typeof replacer === "function") {
						const key = obj instanceof Set ? it : String(i++);
						it = replacer.call(obj, key, it);
					}
					seq.items.push(createNode(it, void 0, ctx));
				}
			}
			return seq;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/seq.js
var seq;
var init_seq = __esmMin((() => {
	init_identity();
	init_YAMLSeq();
	seq = {
		collection: "seq",
		default: true,
		nodeClass: YAMLSeq,
		tag: "tag:yaml.org,2002:seq",
		resolve(seq, onError) {
			if (!isSeq(seq)) onError("Expected a sequence for this tag");
			return seq;
		},
		createNode: (schema, obj, ctx) => YAMLSeq.from(schema, obj, ctx)
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/string.js
var string;
var init_string = __esmMin((() => {
	init_stringifyString();
	string = {
		identify: (value) => typeof value === "string",
		default: true,
		tag: "tag:yaml.org,2002:str",
		resolve: (str) => str,
		stringify(item, ctx, onComment, onChompKeep) {
			ctx = Object.assign({ actualString: true }, ctx);
			return stringifyString(item, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/common/null.js
var nullTag;
var init_null = __esmMin((() => {
	init_Scalar();
	nullTag = {
		identify: (value) => value == null,
		createNode: () => new Scalar(null),
		default: true,
		tag: "tag:yaml.org,2002:null",
		test: /^(?:~|[Nn]ull|NULL)?$/,
		resolve: () => new Scalar(null),
		stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/bool.js
var boolTag;
var init_bool$1 = __esmMin((() => {
	init_Scalar();
	boolTag = {
		identify: (value) => typeof value === "boolean",
		default: true,
		tag: "tag:yaml.org,2002:bool",
		test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
		resolve: (str) => new Scalar(str[0] === "t" || str[0] === "T"),
		stringify({ source, value }, ctx) {
			if (source && boolTag.test.test(source)) {
				if (value === (source[0] === "t" || source[0] === "T")) return source;
			}
			return value ? ctx.options.trueStr : ctx.options.falseStr;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyNumber.js
function stringifyNumber({ format, minFractionDigits, tag, value }) {
	if (typeof value === "bigint") return String(value);
	const num = typeof value === "number" ? value : Number(value);
	if (!isFinite(num)) return isNaN(num) ? ".nan" : num < 0 ? "-.inf" : ".inf";
	let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
	if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
		let i = n.indexOf(".");
		if (i < 0) {
			i = n.length;
			n += ".";
		}
		let d = minFractionDigits - (n.length - i - 1);
		while (d-- > 0) n += "0";
	}
	return n;
}
var init_stringifyNumber = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/float.js
var floatNaN$1, floatExp$1, float$1;
var init_float$1 = __esmMin((() => {
	init_Scalar();
	init_stringifyNumber();
	floatNaN$1 = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
		resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
		stringify: stringifyNumber
	};
	floatExp$1 = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		format: "EXP",
		test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
		resolve: (str) => parseFloat(str),
		stringify(node) {
			const num = Number(node.value);
			return isFinite(num) ? num.toExponential() : stringifyNumber(node);
		}
	};
	float$1 = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
		resolve(str) {
			const node = new Scalar(parseFloat(str));
			const dot = str.indexOf(".");
			if (dot !== -1 && str[str.length - 1] === "0") node.minFractionDigits = str.length - dot - 1;
			return node;
		},
		stringify: stringifyNumber
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/int.js
function intStringify$1(node, radix, prefix) {
	const { value } = node;
	if (intIdentify$2(value) && value >= 0) return prefix + value.toString(radix);
	return stringifyNumber(node);
}
var intIdentify$2, intResolve$1, intOct$1, int$1, intHex$1;
var init_int$1 = __esmMin((() => {
	init_stringifyNumber();
	intIdentify$2 = (value) => typeof value === "bigint" || Number.isInteger(value);
	intResolve$1 = (str, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str.substring(offset), radix);
	intOct$1 = {
		identify: (value) => intIdentify$2(value) && value >= 0,
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "OCT",
		test: /^0o[0-7]+$/,
		resolve: (str, _onError, opt) => intResolve$1(str, 2, 8, opt),
		stringify: (node) => intStringify$1(node, 8, "0o")
	};
	int$1 = {
		identify: intIdentify$2,
		default: true,
		tag: "tag:yaml.org,2002:int",
		test: /^[-+]?[0-9]+$/,
		resolve: (str, _onError, opt) => intResolve$1(str, 0, 10, opt),
		stringify: stringifyNumber
	};
	intHex$1 = {
		identify: (value) => intIdentify$2(value) && value >= 0,
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "HEX",
		test: /^0x[0-9a-fA-F]+$/,
		resolve: (str, _onError, opt) => intResolve$1(str, 2, 16, opt),
		stringify: (node) => intStringify$1(node, 16, "0x")
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/core/schema.js
var schema$3;
var init_schema$2 = __esmMin((() => {
	init_map();
	init_null();
	init_seq();
	init_string();
	init_bool$1();
	init_float$1();
	init_int$1();
	schema$3 = [
		map,
		seq,
		string,
		nullTag,
		boolTag,
		intOct$1,
		int$1,
		intHex$1,
		floatNaN$1,
		floatExp$1,
		float$1
	];
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/json/schema.js
function intIdentify$1(value) {
	return typeof value === "bigint" || Number.isInteger(value);
}
var stringifyJSON, jsonScalars, schema$2;
var init_schema$1 = __esmMin((() => {
	init_Scalar();
	init_map();
	init_seq();
	stringifyJSON = ({ value }) => JSON.stringify(value);
	jsonScalars = [
		{
			identify: (value) => typeof value === "string",
			default: true,
			tag: "tag:yaml.org,2002:str",
			resolve: (str) => str,
			stringify: stringifyJSON
		},
		{
			identify: (value) => value == null,
			createNode: () => new Scalar(null),
			default: true,
			tag: "tag:yaml.org,2002:null",
			test: /^null$/,
			resolve: () => null,
			stringify: stringifyJSON
		},
		{
			identify: (value) => typeof value === "boolean",
			default: true,
			tag: "tag:yaml.org,2002:bool",
			test: /^true$|^false$/,
			resolve: (str) => str === "true",
			stringify: stringifyJSON
		},
		{
			identify: intIdentify$1,
			default: true,
			tag: "tag:yaml.org,2002:int",
			test: /^-?(?:0|[1-9][0-9]*)$/,
			resolve: (str, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str) : parseInt(str, 10),
			stringify: ({ value }) => intIdentify$1(value) ? value.toString() : JSON.stringify(value)
		},
		{
			identify: (value) => typeof value === "number",
			default: true,
			tag: "tag:yaml.org,2002:float",
			test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
			resolve: (str) => parseFloat(str),
			stringify: stringifyJSON
		}
	];
	schema$2 = [map, seq].concat(jsonScalars, {
		default: true,
		tag: "",
		test: /^/,
		resolve(str, onError) {
			onError(`Unresolved plain scalar ${JSON.stringify(str)}`);
			return str;
		}
	});
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/binary.js
var binary;
var init_binary = __esmMin((() => {
	init_Scalar();
	init_stringifyString();
	binary = {
		identify: (value) => value instanceof Uint8Array,
		default: false,
		tag: "tag:yaml.org,2002:binary",
		/**
		* Returns a Buffer in node and an Uint8Array in browsers
		*
		* To use the resulting buffer as an image, you'll want to do something like:
		*
		*   const blob = new Blob([buffer], { type: 'image/jpeg' })
		*   document.querySelector('#photo').src = URL.createObjectURL(blob)
		*/
		resolve(src, onError) {
			if (typeof atob === "function") {
				const str = atob(src.replace(/[\n\r]/g, ""));
				const buffer = new Uint8Array(str.length);
				for (let i = 0; i < str.length; ++i) buffer[i] = str.charCodeAt(i);
				return buffer;
			} else {
				onError("This environment does not support reading binary tags; either Buffer or atob is required");
				return src;
			}
		},
		stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
			if (!value) return "";
			const buf = value;
			let str;
			if (typeof btoa === "function") {
				let s = "";
				for (let i = 0; i < buf.length; ++i) s += String.fromCharCode(buf[i]);
				str = btoa(s);
			} else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
			type ?? (type = Scalar.BLOCK_LITERAL);
			if (type !== Scalar.QUOTE_DOUBLE) {
				const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
				const n = Math.ceil(str.length / lineWidth);
				const lines = new Array(n);
				for (let i = 0, o = 0; i < n; ++i, o += lineWidth) lines[i] = str.substr(o, lineWidth);
				str = lines.join(type === Scalar.BLOCK_LITERAL ? "\n" : " ");
			}
			return stringifyString({
				comment,
				type,
				value: str
			}, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/pairs.js
function resolvePairs(seq, onError) {
	if (isSeq(seq)) for (let i = 0; i < seq.items.length; ++i) {
		let item = seq.items[i];
		if (isPair(item)) continue;
		else if (isMap(item)) {
			if (item.items.length > 1) onError("Each pair must have its own sequence indicator");
			const pair = item.items[0] || new Pair(new Scalar(null));
			if (item.commentBefore) pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}\n${pair.key.commentBefore}` : item.commentBefore;
			if (item.comment) {
				const cn = pair.value ?? pair.key;
				cn.comment = cn.comment ? `${item.comment}\n${cn.comment}` : item.comment;
			}
			item = pair;
		}
		seq.items[i] = isPair(item) ? item : new Pair(item);
	}
	else onError("Expected a sequence for this tag");
	return seq;
}
function createPairs(schema, iterable, ctx) {
	const { replacer } = ctx;
	const pairs = new YAMLSeq(schema);
	pairs.tag = "tag:yaml.org,2002:pairs";
	let i = 0;
	if (iterable && Symbol.iterator in Object(iterable)) for (let it of iterable) {
		if (typeof replacer === "function") it = replacer.call(iterable, String(i++), it);
		let key, value;
		if (Array.isArray(it)) {
			if (it.length === 2) {
				key = it[0];
				value = it[1];
			} else throw new TypeError(`Expected [key, value] tuple: ${it}`);
		} else if (it && it instanceof Object) {
			const keys = Object.keys(it);
			if (keys.length === 1) {
				key = keys[0];
				value = it[key];
			} else throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
		} else key = it;
		pairs.items.push(createPair(key, value, ctx));
	}
	return pairs;
}
var pairs;
var init_pairs = __esmMin((() => {
	init_identity();
	init_Pair();
	init_Scalar();
	init_YAMLSeq();
	pairs = {
		collection: "seq",
		default: false,
		tag: "tag:yaml.org,2002:pairs",
		resolve: resolvePairs,
		createNode: createPairs
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/omap.js
var YAMLOMap, omap;
var init_omap = __esmMin((() => {
	init_identity();
	init_toJS();
	init_YAMLMap();
	init_YAMLSeq();
	init_pairs();
	YAMLOMap = class YAMLOMap extends YAMLSeq {
		constructor() {
			super();
			this.add = YAMLMap.prototype.add.bind(this);
			this.delete = YAMLMap.prototype.delete.bind(this);
			this.get = YAMLMap.prototype.get.bind(this);
			this.has = YAMLMap.prototype.has.bind(this);
			this.set = YAMLMap.prototype.set.bind(this);
			this.tag = YAMLOMap.tag;
		}
		/**
		* If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
		* but TypeScript won't allow widening the signature of a child method.
		*/
		toJSON(_, ctx) {
			if (!ctx) return super.toJSON(_);
			const map = /* @__PURE__ */ new Map();
			if (ctx?.onCreate) ctx.onCreate(map);
			for (const pair of this.items) {
				let key, value;
				if (isPair(pair)) {
					key = toJS(pair.key, "", ctx);
					value = toJS(pair.value, key, ctx);
				} else key = toJS(pair, "", ctx);
				if (map.has(key)) throw new Error("Ordered maps must not include duplicate keys");
				map.set(key, value);
			}
			return map;
		}
		static from(schema, iterable, ctx) {
			const pairs = createPairs(schema, iterable, ctx);
			const omap = new this();
			omap.items = pairs.items;
			return omap;
		}
	};
	YAMLOMap.tag = "tag:yaml.org,2002:omap";
	omap = {
		collection: "seq",
		identify: (value) => value instanceof Map,
		nodeClass: YAMLOMap,
		default: false,
		tag: "tag:yaml.org,2002:omap",
		resolve(seq, onError) {
			const pairs = resolvePairs(seq, onError);
			const seenKeys = [];
			for (const { key } of pairs.items) if (isScalar$1(key)) {
				if (seenKeys.includes(key.value)) onError(`Ordered maps must not include duplicate keys: ${key.value}`);
				else seenKeys.push(key.value);
			}
			return Object.assign(new YAMLOMap(), pairs);
		},
		createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/bool.js
function boolStringify({ value, source }, ctx) {
	if (source && (value ? trueTag : falseTag).test.test(source)) return source;
	return value ? ctx.options.trueStr : ctx.options.falseStr;
}
var trueTag, falseTag;
var init_bool = __esmMin((() => {
	init_Scalar();
	trueTag = {
		identify: (value) => value === true,
		default: true,
		tag: "tag:yaml.org,2002:bool",
		test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
		resolve: () => new Scalar(true),
		stringify: boolStringify
	};
	falseTag = {
		identify: (value) => value === false,
		default: true,
		tag: "tag:yaml.org,2002:bool",
		test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
		resolve: () => new Scalar(false),
		stringify: boolStringify
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/float.js
var floatNaN, floatExp, float;
var init_float = __esmMin((() => {
	init_Scalar();
	init_stringifyNumber();
	floatNaN = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
		resolve: (str) => str.slice(-3).toLowerCase() === "nan" ? NaN : str[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
		stringify: stringifyNumber
	};
	floatExp = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		format: "EXP",
		test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
		resolve: (str) => parseFloat(str.replace(/_/g, "")),
		stringify(node) {
			const num = Number(node.value);
			return isFinite(num) ? num.toExponential() : stringifyNumber(node);
		}
	};
	float = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
		resolve(str) {
			const node = new Scalar(parseFloat(str.replace(/_/g, "")));
			const dot = str.indexOf(".");
			if (dot !== -1) {
				const f = str.substring(dot + 1).replace(/_/g, "");
				if (f[f.length - 1] === "0") node.minFractionDigits = f.length;
			}
			return node;
		},
		stringify: stringifyNumber
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/int.js
function intResolve(str, offset, radix, { intAsBigInt }) {
	const sign = str[0];
	if (sign === "-" || sign === "+") offset += 1;
	str = str.substring(offset).replace(/_/g, "");
	if (intAsBigInt) {
		switch (radix) {
			case 2:
				str = `0b${str}`;
				break;
			case 8:
				str = `0o${str}`;
				break;
			case 16: str = `0x${str}`;
		}
		const n = BigInt(str);
		return sign === "-" ? BigInt(-1) * n : n;
	}
	const n = parseInt(str, radix);
	return sign === "-" ? -1 * n : n;
}
function intStringify(node, radix, prefix) {
	const { value } = node;
	if (intIdentify(value)) {
		const str = value.toString(radix);
		return value < 0 ? "-" + prefix + str.substr(1) : prefix + str;
	}
	return stringifyNumber(node);
}
var intIdentify, intBin, intOct, int, intHex;
var init_int = __esmMin((() => {
	init_stringifyNumber();
	intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
	intBin = {
		identify: intIdentify,
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "BIN",
		test: /^[-+]?0b[0-1_]+$/,
		resolve: (str, _onError, opt) => intResolve(str, 2, 2, opt),
		stringify: (node) => intStringify(node, 2, "0b")
	};
	intOct = {
		identify: intIdentify,
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "OCT",
		test: /^[-+]?0[0-7_]+$/,
		resolve: (str, _onError, opt) => intResolve(str, 1, 8, opt),
		stringify: (node) => intStringify(node, 8, "0")
	};
	int = {
		identify: intIdentify,
		default: true,
		tag: "tag:yaml.org,2002:int",
		test: /^[-+]?[0-9][0-9_]*$/,
		resolve: (str, _onError, opt) => intResolve(str, 0, 10, opt),
		stringify: stringifyNumber
	};
	intHex = {
		identify: intIdentify,
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "HEX",
		test: /^[-+]?0x[0-9a-fA-F_]+$/,
		resolve: (str, _onError, opt) => intResolve(str, 2, 16, opt),
		stringify: (node) => intStringify(node, 16, "0x")
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/set.js
var YAMLSet, set;
var init_set = __esmMin((() => {
	init_identity();
	init_Pair();
	init_YAMLMap();
	YAMLSet = class YAMLSet extends YAMLMap {
		constructor(schema) {
			super(schema);
			this.tag = YAMLSet.tag;
		}
		add(key) {
			let pair;
			if (isPair(key)) pair = key;
			else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null) pair = new Pair(key.key, null);
			else pair = new Pair(key, null);
			if (!findPair(this.items, pair.key)) this.items.push(pair);
		}
		/**
		* If `keepPair` is `true`, returns the Pair matching `key`.
		* Otherwise, returns the value of that Pair's key.
		*/
		get(key, keepPair) {
			const pair = findPair(this.items, key);
			return !keepPair && isPair(pair) ? isScalar$1(pair.key) ? pair.key.value : pair.key : pair;
		}
		set(key, value) {
			if (typeof value !== "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
			const prev = findPair(this.items, key);
			if (prev && !value) this.items.splice(this.items.indexOf(prev), 1);
			else if (!prev && value) this.items.push(new Pair(key));
		}
		toJSON(_, ctx) {
			return super.toJSON(_, ctx, Set);
		}
		toString(ctx, onComment, onChompKeep) {
			if (!ctx) return JSON.stringify(this);
			if (this.hasAllNullValues(true)) return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
			else throw new Error("Set items must all have null values");
		}
		static from(schema, iterable, ctx) {
			const { replacer } = ctx;
			const set = new this(schema);
			if (iterable && Symbol.iterator in Object(iterable)) for (let value of iterable) {
				if (typeof replacer === "function") value = replacer.call(iterable, value, value);
				set.items.push(createPair(value, null, ctx));
			}
			return set;
		}
	};
	YAMLSet.tag = "tag:yaml.org,2002:set";
	set = {
		collection: "map",
		identify: (value) => value instanceof Set,
		nodeClass: YAMLSet,
		default: false,
		tag: "tag:yaml.org,2002:set",
		createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
		resolve(map, onError) {
			if (isMap(map)) {
				if (map.hasAllNullValues(true)) return Object.assign(new YAMLSet(), map);
				else onError("Set items must all have null values");
			} else onError("Expected a mapping for this tag");
			return map;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/timestamp.js
/** Internal types handle bigint as number, because TS can't figure it out. */
function parseSexagesimal(str, asBigInt) {
	const sign = str[0];
	const parts = sign === "-" || sign === "+" ? str.substring(1) : str;
	const num = (n) => asBigInt ? BigInt(n) : Number(n);
	const res = parts.replace(/_/g, "").split(":").reduce((res, p) => res * num(60) + num(p), num(0));
	return sign === "-" ? num(-1) * res : res;
}
/**
* hhhh:mm:ss.sss
*
* Internal types handle bigint as number, because TS can't figure it out.
*/
function stringifySexagesimal(node) {
	let { value } = node;
	let num = (n) => n;
	if (typeof value === "bigint") num = (n) => BigInt(n);
	else if (isNaN(value) || !isFinite(value)) return stringifyNumber(node);
	let sign = "";
	if (value < 0) {
		sign = "-";
		value *= num(-1);
	}
	const _60 = num(60);
	const parts = [value % _60];
	if (value < 60) parts.unshift(0);
	else {
		value = (value - parts[0]) / _60;
		parts.unshift(value % _60);
		if (value >= 60) {
			value = (value - parts[0]) / _60;
			parts.unshift(value);
		}
	}
	return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var intTime, floatTime, timestamp$1;
var init_timestamp = __esmMin((() => {
	init_stringifyNumber();
	intTime = {
		identify: (value) => typeof value === "bigint" || Number.isInteger(value),
		default: true,
		tag: "tag:yaml.org,2002:int",
		format: "TIME",
		test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
		resolve: (str, _onError, { intAsBigInt }) => parseSexagesimal(str, intAsBigInt),
		stringify: stringifySexagesimal
	};
	floatTime = {
		identify: (value) => typeof value === "number",
		default: true,
		tag: "tag:yaml.org,2002:float",
		format: "TIME",
		test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
		resolve: (str) => parseSexagesimal(str, false),
		stringify: stringifySexagesimal
	};
	timestamp$1 = {
		identify: (value) => value instanceof Date,
		default: true,
		tag: "tag:yaml.org,2002:timestamp",
		test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
		resolve(str) {
			const match = str.match(timestamp$1.test);
			if (!match) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
			const [, year, month, day, hour, minute, second] = match.map(Number);
			const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
			let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
			const tz = match[8];
			if (tz && tz !== "Z") {
				let d = parseSexagesimal(tz, false);
				if (Math.abs(d) < 30) d *= 60;
				date -= 6e4 * d;
			}
			return new Date(date);
		},
		stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/yaml-1.1/schema.js
var schema$1;
var init_schema = __esmMin((() => {
	init_map();
	init_null();
	init_seq();
	init_string();
	init_binary();
	init_bool();
	init_float();
	init_int();
	init_merge();
	init_omap();
	init_pairs();
	init_set();
	init_timestamp();
	schema$1 = [
		map,
		seq,
		string,
		nullTag,
		trueTag,
		falseTag,
		intBin,
		intOct,
		int,
		intHex,
		floatNaN,
		floatExp,
		float,
		binary,
		merge,
		omap,
		pairs,
		set,
		intTime,
		floatTime,
		timestamp$1
	];
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/tags.js
function getTags(customTags, schemaName, addMergeTag) {
	const schemaTags = schemas.get(schemaName);
	if (schemaTags && !customTags) return addMergeTag && !schemaTags.includes(merge) ? schemaTags.concat(merge) : schemaTags.slice();
	let tags = schemaTags;
	if (!tags) {
		if (Array.isArray(customTags)) tags = [];
		else {
			const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
			throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
		}
	}
	if (Array.isArray(customTags)) for (const tag of customTags) tags = tags.concat(tag);
	else if (typeof customTags === "function") tags = customTags(tags.slice());
	if (addMergeTag) tags = tags.concat(merge);
	return tags.reduce((tags, tag) => {
		const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
		if (!tagObj) {
			const tagName = JSON.stringify(tag);
			const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
			throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
		}
		if (!tags.includes(tagObj)) tags.push(tagObj);
		return tags;
	}, []);
}
var schemas, tagsByName, coreKnownTags;
var init_tags = __esmMin((() => {
	init_map();
	init_null();
	init_seq();
	init_string();
	init_bool$1();
	init_float$1();
	init_int$1();
	init_schema$2();
	init_schema$1();
	init_binary();
	init_merge();
	init_omap();
	init_pairs();
	init_schema();
	init_set();
	init_timestamp();
	schemas = /* @__PURE__ */ new Map([
		["core", schema$3],
		["failsafe", [
			map,
			seq,
			string
		]],
		["json", schema$2],
		["yaml11", schema$1],
		["yaml-1.1", schema$1]
	]);
	tagsByName = {
		binary,
		bool: boolTag,
		float: float$1,
		floatExp: floatExp$1,
		floatNaN: floatNaN$1,
		floatTime,
		int: int$1,
		intHex: intHex$1,
		intOct: intOct$1,
		intTime,
		map,
		merge,
		null: nullTag,
		omap,
		pairs,
		seq,
		set,
		timestamp: timestamp$1
	};
	coreKnownTags = {
		"tag:yaml.org,2002:binary": binary,
		"tag:yaml.org,2002:merge": merge,
		"tag:yaml.org,2002:omap": omap,
		"tag:yaml.org,2002:pairs": pairs,
		"tag:yaml.org,2002:set": set,
		"tag:yaml.org,2002:timestamp": timestamp$1
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/schema/Schema.js
var sortMapEntriesByKey, Schema;
var init_Schema = __esmMin((() => {
	init_identity();
	init_map();
	init_seq();
	init_string();
	init_tags();
	sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
	Schema = class Schema {
		constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
			this.compat = Array.isArray(compat) ? getTags(compat, "compat") : compat ? getTags(null, compat) : null;
			this.name = typeof schema === "string" && schema || "core";
			this.knownTags = resolveKnownTags ? coreKnownTags : {};
			this.tags = getTags(customTags, this.name, merge);
			this.toStringOptions = toStringDefaults ?? null;
			Object.defineProperty(this, MAP, { value: map });
			Object.defineProperty(this, SCALAR$1, { value: string });
			Object.defineProperty(this, SEQ, { value: seq });
			this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
		}
		clone() {
			const copy = Object.create(Schema.prototype, Object.getOwnPropertyDescriptors(this));
			copy.tags = this.tags.slice();
			return copy;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/stringify/stringifyDocument.js
function stringifyDocument(doc, options) {
	const lines = [];
	let hasDirectives = options.directives === true;
	if (options.directives !== false && doc.directives) {
		const dir = doc.directives.toString(doc);
		if (dir) {
			lines.push(dir);
			hasDirectives = true;
		} else if (doc.directives.docStart) hasDirectives = true;
	}
	if (hasDirectives) lines.push("---");
	const ctx = createStringifyContext(doc, options);
	const { commentString } = ctx.options;
	if (doc.commentBefore) {
		if (lines.length !== 1) lines.unshift("");
		const cs = commentString(doc.commentBefore);
		lines.unshift(indentComment(cs, ""));
	}
	let chompKeep = false;
	let contentComment = null;
	if (doc.contents) {
		if (isNode(doc.contents)) {
			if (doc.contents.spaceBefore && hasDirectives) lines.push("");
			if (doc.contents.commentBefore) {
				const cs = commentString(doc.contents.commentBefore);
				lines.push(indentComment(cs, ""));
			}
			ctx.forceBlockIndent = !!doc.comment;
			contentComment = doc.contents.comment;
		}
		const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
		let body = stringify$4(doc.contents, ctx, () => contentComment = null, onChompKeep);
		if (contentComment) body += lineComment(body, "", commentString(contentComment));
		if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") lines[lines.length - 1] = `--- ${body}`;
		else lines.push(body);
	} else lines.push(stringify$4(doc.contents, ctx));
	if (doc.directives?.docEnd) {
		if (doc.comment) {
			const cs = commentString(doc.comment);
			if (cs.includes("\n")) {
				lines.push("...");
				lines.push(indentComment(cs, ""));
			} else lines.push(`... ${cs}`);
		} else lines.push("...");
	} else {
		let dc = doc.comment;
		if (dc && chompKeep) dc = dc.replace(/^\n+/, "");
		if (dc) {
			if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "") lines.push("");
			lines.push(indentComment(commentString(dc), ""));
		}
	}
	return lines.join("\n") + "\n";
}
var init_stringifyDocument = __esmMin((() => {
	init_identity();
	init_stringify();
	init_stringifyComment();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/doc/Document.js
function assertCollection(contents) {
	if (isCollection$1(contents)) return true;
	throw new Error("Expected a YAML collection as document contents");
}
var Document;
var init_Document = __esmMin((() => {
	init_Alias();
	init_Collection();
	init_identity();
	init_Pair();
	init_toJS();
	init_Schema();
	init_stringifyDocument();
	init_anchors();
	init_applyReviver();
	init_createNode();
	init_directives();
	Document = class Document {
		constructor(value, replacer, options) {
			/** A comment before this Document */
			this.commentBefore = null;
			/** A comment immediately after this Document */
			this.comment = null;
			/** Errors encountered during parsing. */
			this.errors = [];
			/** Warnings encountered during parsing. */
			this.warnings = [];
			Object.defineProperty(this, NODE_TYPE, { value: DOC });
			let _replacer = null;
			if (typeof replacer === "function" || Array.isArray(replacer)) _replacer = replacer;
			else if (options === void 0 && replacer) {
				options = replacer;
				replacer = void 0;
			}
			const opt = Object.assign({
				intAsBigInt: false,
				keepSourceTokens: false,
				logLevel: "warn",
				prettyErrors: true,
				strict: true,
				stringKeys: false,
				uniqueKeys: true,
				version: "1.2"
			}, options);
			this.options = opt;
			let { version } = opt;
			if (options?._directives) {
				this.directives = options._directives.atDocument();
				if (this.directives.yaml.explicit) version = this.directives.yaml.version;
			} else this.directives = new Directives({ version });
			this.setSchema(version, options);
			this.contents = value === void 0 ? null : this.createNode(value, _replacer, options);
		}
		/**
		* Create a deep copy of this Document and its contents.
		*
		* Custom Node values that inherit from `Object` still refer to their original instances.
		*/
		clone() {
			const copy = Object.create(Document.prototype, { [NODE_TYPE]: { value: DOC } });
			copy.commentBefore = this.commentBefore;
			copy.comment = this.comment;
			copy.errors = this.errors.slice();
			copy.warnings = this.warnings.slice();
			copy.options = Object.assign({}, this.options);
			if (this.directives) copy.directives = this.directives.clone();
			copy.schema = this.schema.clone();
			copy.contents = isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
			if (this.range) copy.range = this.range.slice();
			return copy;
		}
		/** Adds a value to the document. */
		add(value) {
			if (assertCollection(this.contents)) this.contents.add(value);
		}
		/** Adds a value to the document. */
		addIn(path, value) {
			if (assertCollection(this.contents)) this.contents.addIn(path, value);
		}
		/**
		* Create a new `Alias` node, ensuring that the target `node` has the required anchor.
		*
		* If `node` already has an anchor, `name` is ignored.
		* Otherwise, the `node.anchor` value will be set to `name`,
		* or if an anchor with that name is already present in the document,
		* `name` will be used as a prefix for a new unique anchor.
		* If `name` is undefined, the generated anchor will use 'a' as a prefix.
		*/
		createAlias(node, name) {
			if (!node.anchor) {
				const prev = anchorNames(this);
				node.anchor = !name || prev.has(name) ? findNewAnchor(name || "a", prev) : name;
			}
			return new Alias(node.anchor);
		}
		createNode(value, replacer, options) {
			let _replacer = void 0;
			if (typeof replacer === "function") {
				value = replacer.call({ "": value }, "", value);
				_replacer = replacer;
			} else if (Array.isArray(replacer)) {
				const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
				const asStr = replacer.filter(keyToStr).map(String);
				if (asStr.length > 0) replacer = replacer.concat(asStr);
				_replacer = replacer;
			} else if (options === void 0 && replacer) {
				options = replacer;
				replacer = void 0;
			}
			const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options ?? {};
			const { onAnchor, setAnchors, sourceObjects } = createNodeAnchors(this, anchorPrefix || "a");
			const ctx = {
				aliasDuplicateObjects: aliasDuplicateObjects ?? true,
				keepUndefined: keepUndefined ?? false,
				onAnchor,
				onTagObj,
				replacer: _replacer,
				schema: this.schema,
				sourceObjects
			};
			const node = createNode(value, tag, ctx);
			if (flow && isCollection$1(node)) node.flow = true;
			setAnchors();
			return node;
		}
		/**
		* Convert a key and a value into a `Pair` using the current schema,
		* recursively wrapping all values as `Scalar` or `Collection` nodes.
		*/
		createPair(key, value, options = {}) {
			const k = this.createNode(key, null, options);
			const v = this.createNode(value, null, options);
			return new Pair(k, v);
		}
		/**
		* Removes a value from the document.
		* @returns `true` if the item was found and removed.
		*/
		delete(key) {
			return assertCollection(this.contents) ? this.contents.delete(key) : false;
		}
		/**
		* Removes a value from the document.
		* @returns `true` if the item was found and removed.
		*/
		deleteIn(path) {
			if (isEmptyPath(path)) {
				if (this.contents == null) return false;
				this.contents = null;
				return true;
			}
			return assertCollection(this.contents) ? this.contents.deleteIn(path) : false;
		}
		/**
		* Returns item at `key`, or `undefined` if not found. By default unwraps
		* scalar values from their surrounding node; to disable set `keepScalar` to
		* `true` (collections are always returned intact).
		*/
		get(key, keepScalar) {
			return isCollection$1(this.contents) ? this.contents.get(key, keepScalar) : void 0;
		}
		/**
		* Returns item at `path`, or `undefined` if not found. By default unwraps
		* scalar values from their surrounding node; to disable set `keepScalar` to
		* `true` (collections are always returned intact).
		*/
		getIn(path, keepScalar) {
			if (isEmptyPath(path)) return !keepScalar && isScalar$1(this.contents) ? this.contents.value : this.contents;
			return isCollection$1(this.contents) ? this.contents.getIn(path, keepScalar) : void 0;
		}
		/**
		* Checks if the document includes a value with the key `key`.
		*/
		has(key) {
			return isCollection$1(this.contents) ? this.contents.has(key) : false;
		}
		/**
		* Checks if the document includes a value at `path`.
		*/
		hasIn(path) {
			if (isEmptyPath(path)) return this.contents !== void 0;
			return isCollection$1(this.contents) ? this.contents.hasIn(path) : false;
		}
		/**
		* Sets a value in this document. For `!!set`, `value` needs to be a
		* boolean to add/remove the item from the set.
		*/
		set(key, value) {
			if (this.contents == null) this.contents = collectionFromPath(this.schema, [key], value);
			else if (assertCollection(this.contents)) this.contents.set(key, value);
		}
		/**
		* Sets a value in this document. For `!!set`, `value` needs to be a
		* boolean to add/remove the item from the set.
		*/
		setIn(path, value) {
			if (isEmptyPath(path)) this.contents = value;
			else if (this.contents == null) this.contents = collectionFromPath(this.schema, Array.from(path), value);
			else if (assertCollection(this.contents)) this.contents.setIn(path, value);
		}
		/**
		* Change the YAML version and schema used by the document.
		* A `null` version disables support for directives, explicit tags, anchors, and aliases.
		* It also requires the `schema` option to be given as a `Schema` instance value.
		*
		* Overrides all previously set schema options.
		*/
		setSchema(version, options = {}) {
			if (typeof version === "number") version = String(version);
			let opt;
			switch (version) {
				case "1.1":
					if (this.directives) this.directives.yaml.version = "1.1";
					else this.directives = new Directives({ version: "1.1" });
					opt = {
						resolveKnownTags: false,
						schema: "yaml-1.1"
					};
					break;
				case "1.2":
				case "next":
					if (this.directives) this.directives.yaml.version = version;
					else this.directives = new Directives({ version });
					opt = {
						resolveKnownTags: true,
						schema: "core"
					};
					break;
				case null:
					if (this.directives) delete this.directives;
					opt = null;
					break;
				default: {
					const sv = JSON.stringify(version);
					throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
				}
			}
			if (options.schema instanceof Object) this.schema = options.schema;
			else if (opt) this.schema = new Schema(Object.assign(opt, options));
			else throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
		}
		toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
			const ctx = {
				anchors: /* @__PURE__ */ new Map(),
				doc: this,
				keep: !json,
				mapAsMap: mapAsMap === true,
				mapKeyWarned: false,
				maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
			};
			const res = toJS(this.contents, jsonArg ?? "", ctx);
			if (typeof onAnchor === "function") for (const { count, res } of ctx.anchors.values()) onAnchor(res, count);
			return typeof reviver === "function" ? applyReviver(reviver, { "": res }, "", res) : res;
		}
		/**
		* A JSON representation of the document `contents`.
		*
		* @param jsonArg Used by `JSON.stringify` to indicate the array index or
		*   property name.
		*/
		toJSON(jsonArg, onAnchor) {
			return this.toJS({
				json: true,
				jsonArg,
				mapAsMap: false,
				onAnchor
			});
		}
		/** A YAML representation of the document. */
		toString(options = {}) {
			if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
			if ("indent" in options && (!Number.isInteger(options.indent) || Number(options.indent) <= 0)) {
				const s = JSON.stringify(options.indent);
				throw new Error(`"indent" option must be a positive integer, not ${s}`);
			}
			return stringifyDocument(this, options);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/errors.js
var YAMLError, YAMLParseError, YAMLWarning, prettifyError;
var init_errors = __esmMin((() => {
	YAMLError = class extends Error {
		constructor(name, pos, code, message) {
			super();
			this.name = name;
			this.code = code;
			this.message = message;
			this.pos = pos;
		}
	};
	YAMLParseError = class extends YAMLError {
		constructor(pos, code, message) {
			super("YAMLParseError", pos, code, message);
		}
	};
	YAMLWarning = class extends YAMLError {
		constructor(pos, code, message) {
			super("YAMLWarning", pos, code, message);
		}
	};
	prettifyError = (src, lc) => (error) => {
		if (error.pos[0] === -1) return;
		error.linePos = error.pos.map((pos) => lc.linePos(pos));
		const { line, col } = error.linePos[0];
		error.message += ` at line ${line}, column ${col}`;
		let ci = col - 1;
		let lineStr = src.substring(lc.lineStarts[line - 1], lc.lineStarts[line]).replace(/[\n\r]+$/, "");
		if (ci >= 60 && lineStr.length > 80) {
			const trimStart = Math.min(ci - 39, lineStr.length - 79);
			lineStr = "…" + lineStr.substring(trimStart);
			ci -= trimStart - 1;
		}
		if (lineStr.length > 80) lineStr = lineStr.substring(0, 79) + "…";
		if (line > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
			let prev = src.substring(lc.lineStarts[line - 2], lc.lineStarts[line - 1]);
			if (prev.length > 80) prev = prev.substring(0, 79) + "…\n";
			lineStr = prev + lineStr;
		}
		if (/[^ ]/.test(lineStr)) {
			let count = 1;
			const end = error.linePos[1];
			if (end?.line === line && end.col > col) count = Math.max(1, Math.min(end.col - col, 80 - ci));
			const pointer = " ".repeat(ci) + "^".repeat(count);
			error.message += `:\n\n${lineStr}\n${pointer}\n`;
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-props.js
function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
	let spaceBefore = false;
	let atNewline = startOnNewline;
	let hasSpace = startOnNewline;
	let comment = "";
	let commentSep = "";
	let hasNewline = false;
	let reqSpace = false;
	let tab = null;
	let anchor = null;
	let tag = null;
	let newlineAfterProp = null;
	let comma = null;
	let found = null;
	let start = null;
	for (const token of tokens) {
		if (reqSpace) {
			if (token.type !== "space" && token.type !== "newline" && token.type !== "comma") onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
			reqSpace = false;
		}
		if (tab) {
			if (atNewline && token.type !== "comment" && token.type !== "newline") onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
			tab = null;
		}
		switch (token.type) {
			case "space":
				if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) tab = token;
				hasSpace = true;
				break;
			case "comment": {
				if (!hasSpace) onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
				const cb = token.source.substring(1) || " ";
				if (!comment) comment = cb;
				else comment += commentSep + cb;
				commentSep = "";
				atNewline = false;
				break;
			}
			case "newline":
				if (atNewline) {
					if (comment) comment += token.source;
					else if (!found || indicator !== "seq-item-ind") spaceBefore = true;
				} else commentSep += token.source;
				atNewline = true;
				hasNewline = true;
				if (anchor || tag) newlineAfterProp = token;
				hasSpace = true;
				break;
			case "anchor":
				if (anchor) onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
				if (token.source.endsWith(":")) onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
				anchor = token;
				start ?? (start = token.offset);
				atNewline = false;
				hasSpace = false;
				reqSpace = true;
				break;
			case "tag":
				if (tag) onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
				tag = token;
				start ?? (start = token.offset);
				atNewline = false;
				hasSpace = false;
				reqSpace = true;
				break;
			case indicator:
				if (anchor || tag) onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
				if (found) onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
				found = token;
				atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
				hasSpace = false;
				break;
			case "comma": if (flow) {
				if (comma) onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
				comma = token;
				atNewline = false;
				hasSpace = false;
				break;
			}
			default:
				onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
				atNewline = false;
				hasSpace = false;
		}
	}
	const last = tokens[tokens.length - 1];
	const end = last ? last.offset + last.source.length : offset;
	if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
	if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq")) onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
	return {
		comma,
		found,
		spaceBefore,
		comment,
		hasNewline,
		anchor,
		tag,
		newlineAfterProp,
		end,
		start: start ?? end
	};
}
var init_resolve_props = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-contains-newline.js
function containsNewline(key) {
	if (!key) return null;
	switch (key.type) {
		case "alias":
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			if (key.source.includes("\n")) return true;
			if (key.end) {
				for (const st of key.end) if (st.type === "newline") return true;
			}
			return false;
		case "flow-collection":
			for (const it of key.items) {
				for (const st of it.start) if (st.type === "newline") return true;
				if (it.sep) {
					for (const st of it.sep) if (st.type === "newline") return true;
				}
				if (containsNewline(it.key) || containsNewline(it.value)) return true;
			}
			return false;
		default: return true;
	}
}
var init_util_contains_newline = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-flow-indent-check.js
function flowIndentCheck(indent, fc, onError) {
	if (fc?.type === "flow-collection") {
		const end = fc.end[0];
		if (end.indent === indent && (end.source === "]" || end.source === "}") && containsNewline(fc)) onError(end, "BAD_INDENT", "Flow end indicator should be more indented than parent", true);
	}
}
var init_util_flow_indent_check = __esmMin((() => {
	init_util_contains_newline();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-map-includes.js
function mapIncludes(ctx, items, search) {
	const { uniqueKeys } = ctx.options;
	if (uniqueKeys === false) return false;
	const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || isScalar$1(a) && isScalar$1(b) && a.value === b.value;
	return items.some((pair) => isEqual(pair.key, search));
}
var init_util_map_includes = __esmMin((() => {
	init_identity();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-map.js
function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
	const map = new ((tag?.nodeClass) ?? YAMLMap)(ctx.schema);
	if (ctx.atRoot) ctx.atRoot = false;
	let offset = bm.offset;
	let commentEnd = null;
	for (const collItem of bm.items) {
		const { start, key, sep, value } = collItem;
		const keyProps = resolveProps(start, {
			indicator: "explicit-key-ind",
			next: key ?? sep?.[0],
			offset,
			onError,
			parentIndent: bm.indent,
			startOnNewline: true
		});
		const implicitKey = !keyProps.found;
		if (implicitKey) {
			if (key) {
				if (key.type === "block-seq") onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
				else if ("indent" in key && key.indent !== bm.indent) onError(offset, "BAD_INDENT", startColMsg);
			}
			if (!keyProps.anchor && !keyProps.tag && !sep) {
				commentEnd = keyProps.end;
				if (keyProps.comment) {
					if (map.comment) map.comment += "\n" + keyProps.comment;
					else map.comment = keyProps.comment;
				}
				continue;
			}
			if (keyProps.newlineAfterProp || containsNewline(key)) onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
		} else if (keyProps.found?.indent !== bm.indent) onError(offset, "BAD_INDENT", startColMsg);
		ctx.atKey = true;
		const keyStart = keyProps.end;
		const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
		if (ctx.schema.compat) flowIndentCheck(bm.indent, key, onError);
		ctx.atKey = false;
		if (mapIncludes(ctx, map.items, keyNode)) onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
		const valueProps = resolveProps(sep ?? [], {
			indicator: "map-value-ind",
			next: value,
			offset: keyNode.range[2],
			onError,
			parentIndent: bm.indent,
			startOnNewline: !key || key.type === "block-scalar"
		});
		offset = valueProps.end;
		if (valueProps.found) {
			if (implicitKey) {
				if (value?.type === "block-map" && !valueProps.hasNewline) onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
				if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024) onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
			}
			const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
			if (ctx.schema.compat) flowIndentCheck(bm.indent, value, onError);
			offset = valueNode.range[2];
			const pair = new Pair(keyNode, valueNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			map.items.push(pair);
		} else {
			if (implicitKey) onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
			if (valueProps.comment) {
				if (keyNode.comment) keyNode.comment += "\n" + valueProps.comment;
				else keyNode.comment = valueProps.comment;
			}
			const pair = new Pair(keyNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			map.items.push(pair);
		}
	}
	if (commentEnd && commentEnd < offset) onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
	map.range = [
		bm.offset,
		offset,
		commentEnd ?? offset
	];
	return map;
}
var startColMsg;
var init_resolve_block_map = __esmMin((() => {
	init_Pair();
	init_YAMLMap();
	init_resolve_props();
	init_util_contains_newline();
	init_util_flow_indent_check();
	init_util_map_includes();
	startColMsg = "All mapping items must start at the same column";
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-seq.js
function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
	const seq = new ((tag?.nodeClass) ?? YAMLSeq)(ctx.schema);
	if (ctx.atRoot) ctx.atRoot = false;
	if (ctx.atKey) ctx.atKey = false;
	let offset = bs.offset;
	let commentEnd = null;
	for (const { start, value } of bs.items) {
		const props = resolveProps(start, {
			indicator: "seq-item-ind",
			next: value,
			offset,
			onError,
			parentIndent: bs.indent,
			startOnNewline: true
		});
		if (!props.found) {
			if (props.anchor || props.tag || value) {
				if (value?.type === "block-seq") onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
				else onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
			} else {
				commentEnd = props.end;
				if (props.comment) seq.comment = props.comment;
				continue;
			}
		}
		const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
		if (ctx.schema.compat) flowIndentCheck(bs.indent, value, onError);
		offset = node.range[2];
		seq.items.push(node);
	}
	seq.range = [
		bs.offset,
		offset,
		commentEnd ?? offset
	];
	return seq;
}
var init_resolve_block_seq = __esmMin((() => {
	init_YAMLSeq();
	init_resolve_props();
	init_util_flow_indent_check();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-end.js
function resolveEnd(end, offset, reqSpace, onError) {
	let comment = "";
	if (end) {
		let hasSpace = false;
		let sep = "";
		for (const token of end) {
			const { source, type } = token;
			switch (type) {
				case "space":
					hasSpace = true;
					break;
				case "comment": {
					if (reqSpace && !hasSpace) onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
					const cb = source.substring(1) || " ";
					if (!comment) comment = cb;
					else comment += sep + cb;
					sep = "";
					break;
				}
				case "newline":
					if (comment) sep += source;
					hasSpace = true;
					break;
				default: onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
			}
			offset += source.length;
		}
	}
	return {
		comment,
		offset
	};
}
var init_resolve_end = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-flow-collection.js
function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
	const isMap = fc.start.source === "{";
	const fcName = isMap ? "flow map" : "flow sequence";
	const coll = new ((tag?.nodeClass) ?? (isMap ? YAMLMap : YAMLSeq))(ctx.schema);
	coll.flow = true;
	const atRoot = ctx.atRoot;
	if (atRoot) ctx.atRoot = false;
	if (ctx.atKey) ctx.atKey = false;
	let offset = fc.offset + fc.start.source.length;
	for (let i = 0; i < fc.items.length; ++i) {
		const collItem = fc.items[i];
		const { start, key, sep, value } = collItem;
		const props = resolveProps(start, {
			flow: fcName,
			indicator: "explicit-key-ind",
			next: key ?? sep?.[0],
			offset,
			onError,
			parentIndent: fc.indent,
			startOnNewline: false
		});
		if (!props.found) {
			if (!props.anchor && !props.tag && !sep && !value) {
				if (i === 0 && props.comma) onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
				else if (i < fc.items.length - 1) onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
				if (props.comment) {
					if (coll.comment) coll.comment += "\n" + props.comment;
					else coll.comment = props.comment;
				}
				offset = props.end;
				continue;
			}
			if (!isMap && ctx.options.strict && containsNewline(key)) onError(key, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
		}
		if (i === 0) {
			if (props.comma) onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
		} else {
			if (!props.comma) onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
			if (props.comment) {
				let prevItemComment = "";
				loop: for (const st of start) switch (st.type) {
					case "comma":
					case "space": break;
					case "comment":
						prevItemComment = st.source.substring(1);
						break loop;
					default: break loop;
				}
				if (prevItemComment) {
					let prev = coll.items[coll.items.length - 1];
					if (isPair(prev)) prev = prev.value ?? prev.key;
					if (prev.comment) prev.comment += "\n" + prevItemComment;
					else prev.comment = prevItemComment;
					props.comment = props.comment.substring(prevItemComment.length + 1);
				}
			}
		}
		if (!isMap && !sep && !props.found) {
			const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
			coll.items.push(valueNode);
			offset = valueNode.range[2];
			if (isBlock(value)) onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
		} else {
			ctx.atKey = true;
			const keyStart = props.end;
			const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
			if (isBlock(key)) onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
			ctx.atKey = false;
			const valueProps = resolveProps(sep ?? [], {
				flow: fcName,
				indicator: "map-value-ind",
				next: value,
				offset: keyNode.range[2],
				onError,
				parentIndent: fc.indent,
				startOnNewline: false
			});
			if (valueProps.found) {
				if (!isMap && !props.found && ctx.options.strict) {
					if (sep) for (const st of sep) {
						if (st === valueProps.found) break;
						if (st.type === "newline") {
							onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
							break;
						}
					}
					if (props.start < valueProps.found.offset - 1024) onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
				}
			} else if (value) {
				if ("source" in value && value.source?.[0] === ":") onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
				else onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
			}
			const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
			if (valueNode) {
				if (isBlock(value)) onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
			} else if (valueProps.comment) {
				if (keyNode.comment) keyNode.comment += "\n" + valueProps.comment;
				else keyNode.comment = valueProps.comment;
			}
			const pair = new Pair(keyNode, valueNode);
			if (ctx.options.keepSourceTokens) pair.srcToken = collItem;
			if (isMap) {
				const map = coll;
				if (mapIncludes(ctx, map.items, keyNode)) onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
				map.items.push(pair);
			} else {
				const map = new YAMLMap(ctx.schema);
				map.flow = true;
				map.items.push(pair);
				const endRange = (valueNode ?? keyNode).range;
				map.range = [
					keyNode.range[0],
					endRange[1],
					endRange[2]
				];
				coll.items.push(map);
			}
			offset = valueNode ? valueNode.range[2] : valueProps.end;
		}
	}
	const expectedEnd = isMap ? "}" : "]";
	const [ce, ...ee] = fc.end;
	let cePos = offset;
	if (ce?.source === expectedEnd) cePos = ce.offset + ce.source.length;
	else {
		const name = fcName[0].toUpperCase() + fcName.substring(1);
		const msg = atRoot ? `${name} must end with a ${expectedEnd}` : `${name} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
		onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg);
		if (ce && ce.source.length !== 1) ee.unshift(ce);
	}
	if (ee.length > 0) {
		const end = resolveEnd(ee, cePos, ctx.options.strict, onError);
		if (end.comment) {
			if (coll.comment) coll.comment += "\n" + end.comment;
			else coll.comment = end.comment;
		}
		coll.range = [
			fc.offset,
			cePos,
			end.offset
		];
	} else coll.range = [
		fc.offset,
		cePos,
		cePos
	];
	return coll;
}
var blockMsg, isBlock;
var init_resolve_flow_collection = __esmMin((() => {
	init_identity();
	init_Pair();
	init_YAMLMap();
	init_YAMLSeq();
	init_resolve_end();
	init_resolve_props();
	init_util_contains_newline();
	init_util_map_includes();
	blockMsg = "Block collections are not allowed within flow collections";
	isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-collection.js
function resolveCollection(CN, ctx, token, onError, tagName, tag) {
	const coll = token.type === "block-map" ? resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection(CN, ctx, token, onError, tag);
	const Coll = coll.constructor;
	if (tagName === "!" || tagName === Coll.tagName) {
		coll.tag = Coll.tagName;
		return coll;
	}
	if (tagName) coll.tag = tagName;
	return coll;
}
function composeCollection(CN, ctx, token, props, onError) {
	const tagToken = props.tag;
	const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg));
	if (token.type === "block-seq") {
		const { anchor, newlineAfterProp: nl } = props;
		const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
		if (lastProp && (!nl || nl.offset < lastProp.offset)) onError(lastProp, "MISSING_CHAR", "Missing newline after block sequence props");
	}
	const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
	if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.tagName && expType === "seq") return resolveCollection(CN, ctx, token, onError, tagName);
	let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
	if (!tag) {
		const kt = ctx.schema.knownTags[tagName];
		if (kt?.collection === expType) {
			ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
			tag = kt;
		} else {
			if (kt) onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
			else onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
			return resolveCollection(CN, ctx, token, onError, tagName);
		}
	}
	const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
	const res = tag.resolve?.(coll, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg), ctx.options) ?? coll;
	const node = isNode(res) ? res : new Scalar(res);
	node.range = coll.range;
	node.tag = tagName;
	if (tag?.format) node.format = tag.format;
	return node;
}
var init_compose_collection = __esmMin((() => {
	init_identity();
	init_Scalar();
	init_YAMLMap();
	init_YAMLSeq();
	init_resolve_block_map();
	init_resolve_block_seq();
	init_resolve_flow_collection();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-block-scalar.js
function resolveBlockScalar(ctx, scalar, onError) {
	const start = scalar.offset;
	const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
	if (!header) return {
		value: "",
		type: null,
		comment: "",
		range: [
			start,
			start,
			start
		]
	};
	const type = header.mode === ">" ? Scalar.BLOCK_FOLDED : Scalar.BLOCK_LITERAL;
	const lines = scalar.source ? splitLines$1(scalar.source) : [];
	let chompStart = lines.length;
	for (let i = lines.length - 1; i >= 0; --i) {
		const content = lines[i][1];
		if (content === "" || content === "\r") chompStart = i;
		else break;
	}
	if (chompStart === 0) {
		const value = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
		let end = start + header.length;
		if (scalar.source) end += scalar.source.length;
		return {
			value,
			type,
			comment: header.comment,
			range: [
				start,
				end,
				end
			]
		};
	}
	let trimIndent = scalar.indent + header.indent;
	let offset = scalar.offset + header.length;
	let contentStart = 0;
	for (let i = 0; i < chompStart; ++i) {
		const [indent, content] = lines[i];
		if (content === "" || content === "\r") {
			if (header.indent === 0 && indent.length > trimIndent) trimIndent = indent.length;
		} else {
			if (indent.length < trimIndent) onError(offset + indent.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator");
			if (header.indent === 0) trimIndent = indent.length;
			contentStart = i;
			if (trimIndent === 0 && !ctx.atRoot) onError(offset, "BAD_INDENT", "Block scalar values in collections must be indented");
			break;
		}
		offset += indent.length + content.length + 1;
	}
	for (let i = lines.length - 1; i >= chompStart; --i) if (lines[i][0].length > trimIndent) chompStart = i + 1;
	let value = "";
	let sep = "";
	let prevMoreIndented = false;
	for (let i = 0; i < contentStart; ++i) value += lines[i][0].slice(trimIndent) + "\n";
	for (let i = contentStart; i < chompStart; ++i) {
		let [indent, content] = lines[i];
		offset += indent.length + content.length + 1;
		const crlf = content[content.length - 1] === "\r";
		if (crlf) content = content.slice(0, -1);
		/* istanbul ignore if already caught in lexer */
		if (content && indent.length < trimIndent) {
			const message = `Block scalar lines must not be less indented than their ${header.indent ? "explicit indentation indicator" : "first line"}`;
			onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
			indent = "";
		}
		if (type === Scalar.BLOCK_LITERAL) {
			value += sep + indent.slice(trimIndent) + content;
			sep = "\n";
		} else if (indent.length > trimIndent || content[0] === "	") {
			if (sep === " ") sep = "\n";
			else if (!prevMoreIndented && sep === "\n") sep = "\n\n";
			value += sep + indent.slice(trimIndent) + content;
			sep = "\n";
			prevMoreIndented = true;
		} else if (content === "") {
			if (sep === "\n") value += "\n";
			else sep = "\n";
		} else {
			value += sep + content;
			sep = " ";
			prevMoreIndented = false;
		}
	}
	switch (header.chomp) {
		case "-": break;
		case "+":
			for (let i = chompStart; i < lines.length; ++i) value += "\n" + lines[i][0].slice(trimIndent);
			if (value[value.length - 1] !== "\n") value += "\n";
			break;
		default: value += "\n";
	}
	const end = start + header.length + scalar.source.length;
	return {
		value,
		type,
		comment: header.comment,
		range: [
			start,
			end,
			end
		]
	};
}
function parseBlockScalarHeader({ offset, props }, strict, onError) {
	/* istanbul ignore if should not happen */
	if (props[0].type !== "block-scalar-header") {
		onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
		return null;
	}
	const { source } = props[0];
	const mode = source[0];
	let indent = 0;
	let chomp = "";
	let error = -1;
	for (let i = 1; i < source.length; ++i) {
		const ch = source[i];
		if (!chomp && (ch === "-" || ch === "+")) chomp = ch;
		else {
			const n = Number(ch);
			if (!indent && n) indent = n;
			else if (error === -1) error = offset + i;
		}
	}
	if (error !== -1) onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
	let hasSpace = false;
	let comment = "";
	let length = source.length;
	for (let i = 1; i < props.length; ++i) {
		const token = props[i];
		switch (token.type) {
			case "space": hasSpace = true;
			case "newline":
				length += token.source.length;
				break;
			case "comment":
				if (strict && !hasSpace) onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
				length += token.source.length;
				comment = token.source.substring(1);
				break;
			case "error":
				onError(token, "UNEXPECTED_TOKEN", token.message);
				length += token.source.length;
				break;
			/* istanbul ignore next should not happen */
			default: {
				onError(token, "UNEXPECTED_TOKEN", `Unexpected token in block scalar header: ${token.type}`);
				const ts = token.source;
				if (ts && typeof ts === "string") length += ts.length;
			}
		}
	}
	return {
		mode,
		indent,
		chomp,
		comment,
		length
	};
}
/** @returns Array of lines split up as `[indent, content]` */
function splitLines$1(source) {
	const split = source.split(/\n( *)/);
	const first = split[0];
	const m = first.match(/^( *)/);
	const lines = [m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first]];
	for (let i = 1; i < split.length; i += 2) lines.push([split[i], split[i + 1]]);
	return lines;
}
var init_resolve_block_scalar = __esmMin((() => {
	init_Scalar();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/resolve-flow-scalar.js
function resolveFlowScalar(scalar, strict, onError) {
	const { offset, type, source, end } = scalar;
	let _type;
	let value;
	const _onError = (rel, code, msg) => onError(offset + rel, code, msg);
	switch (type) {
		case "scalar":
			_type = Scalar.PLAIN;
			value = plainValue(source, _onError);
			break;
		case "single-quoted-scalar":
			_type = Scalar.QUOTE_SINGLE;
			value = singleQuotedValue(source, _onError);
			break;
		case "double-quoted-scalar":
			_type = Scalar.QUOTE_DOUBLE;
			value = doubleQuotedValue(source, _onError);
			break;
		/* istanbul ignore next should not happen */
		default:
			onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
			return {
				value: "",
				type: null,
				comment: "",
				range: [
					offset,
					offset + source.length,
					offset + source.length
				]
			};
	}
	const valueEnd = offset + source.length;
	const re = resolveEnd(end, valueEnd, strict, onError);
	return {
		value,
		type: _type,
		comment: re.comment,
		range: [
			offset,
			valueEnd,
			re.offset
		]
	};
}
function plainValue(source, onError) {
	let badChar = "";
	switch (source[0]) {
		/* istanbul ignore next should not happen */
		case "	":
			badChar = "a tab character";
			break;
		case ",":
			badChar = "flow indicator character ,";
			break;
		case "%":
			badChar = "directive indicator character %";
			break;
		case "|":
		case ">":
			badChar = `block scalar indicator ${source[0]}`;
			break;
		case "@":
		case "`": badChar = `reserved character ${source[0]}`;
	}
	if (badChar) onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
	return unfoldLines(source);
}
function singleQuotedValue(source, onError) {
	if (source[source.length - 1] !== "'" || source.length === 1) onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
	return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
}
function unfoldLines(source) {
	const line = /(.*?)\r?\n/sy;
	let match = line.exec(source);
	if (!match) return source;
	/**
	* The negative lookbehinds in these RegExps are to
	* prevent causing a polynomial search time in certain cases.
	*
	* The try-catch is for Safari < 16.4 and other old browsers:
	* https://caniuse.com/js-regexp-lookbehind
	*/
	let trimEnd, trimBoth;
	try {
		trimEnd = /* @__PURE__ */ new RegExp("(?<![ 	])[ 	]+$");
		trimBoth = /* @__PURE__ */ new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
	} catch {
		trimEnd = /[ \t]+$/;
		trimBoth = /^[ \t]+|[ \t]+$/g;
	}
	let res = match[1].replace(trimEnd, "");
	let sep = " ";
	let pos = line.lastIndex;
	while (match = line.exec(source)) {
		const lm = match[1].replace(trimBoth, "");
		if (lm === "") {
			if (sep === "\n") res += sep;
			else sep = "\n";
		} else {
			res += sep + lm;
			sep = " ";
		}
		pos = line.lastIndex;
	}
	const last = /[ \t]*(.*)/sy;
	last.lastIndex = pos;
	match = last.exec(source);
	return res + sep + (match?.[1] ?? "");
}
function doubleQuotedValue(source, onError) {
	let res = "";
	for (let i = 1; i < source.length - 1; ++i) {
		const ch = source[i];
		if (ch === "\r" && source[i + 1] === "\n") continue;
		if (ch === "\n") {
			const { fold, offset } = foldNewline(source, i);
			res += fold;
			i = offset;
		} else if (ch === "\\") {
			let next = source[++i];
			const cc = escapeCodes[next];
			if (cc) res += cc;
			else if (next === "\n") {
				next = source[i + 1];
				while (next === " " || next === "	") next = source[++i + 1];
			} else if (next === "\r" && source[i + 1] === "\n") {
				next = source[++i + 1];
				while (next === " " || next === "	") next = source[++i + 1];
			} else if (next === "x" || next === "u" || next === "U") {
				const length = next === "x" ? 2 : next === "u" ? 4 : 8;
				res += parseCharCode(source, i + 1, length, onError);
				i += length;
			} else {
				const raw = source.substr(i - 1, 2);
				onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
				res += raw;
			}
		} else if (ch === " " || ch === "	") {
			const wsStart = i;
			let next = source[i + 1];
			while (next === " " || next === "	") next = source[++i + 1];
			if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n")) res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
		} else res += ch;
	}
	if (source[source.length - 1] !== "\"" || source.length === 1) onError(source.length, "MISSING_CHAR", "Missing closing \"quote");
	return res;
}
/**
* Fold a single newline into a space, multiple newlines to N - 1 newlines.
* Presumes `source[offset] === '\n'`
*/
function foldNewline(source, offset) {
	let fold = "";
	let ch = source[offset + 1];
	while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
		if (ch === "\r" && source[offset + 2] !== "\n") break;
		if (ch === "\n") fold += "\n";
		offset += 1;
		ch = source[offset + 1];
	}
	if (!fold) fold = " ";
	return {
		fold,
		offset
	};
}
function parseCharCode(source, offset, length, onError) {
	const cc = source.substr(offset, length);
	const code = cc.length === length && /^[0-9a-fA-F]+$/.test(cc) ? parseInt(cc, 16) : NaN;
	try {
		return String.fromCodePoint(code);
	} catch {
		const raw = source.substr(offset - 2, length + 2);
		onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
		return raw;
	}
}
var escapeCodes;
var init_resolve_flow_scalar = __esmMin((() => {
	init_Scalar();
	init_resolve_end();
	escapeCodes = {
		"0": "\0",
		a: "\x07",
		b: "\b",
		e: "\x1B",
		f: "\f",
		n: "\n",
		r: "\r",
		t: "	",
		v: "\v",
		N: "",
		_: "\xA0",
		L: "\u2028",
		P: "\u2029",
		" ": " ",
		"\"": "\"",
		"/": "/",
		"\\": "\\",
		"	": "	"
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-scalar.js
function composeScalar(ctx, token, tagToken, onError) {
	const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar(ctx, token, onError) : resolveFlowScalar(token, ctx.options.strict, onError);
	const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg) => onError(tagToken, "TAG_RESOLVE_FAILED", msg)) : null;
	let tag;
	if (ctx.options.stringKeys && ctx.atKey) tag = ctx.schema[SCALAR$1];
	else if (tagName) tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
	else if (token.type === "scalar") tag = findScalarTagByTest(ctx, value, token, onError);
	else tag = ctx.schema[SCALAR$1];
	let scalar;
	try {
		const res = tag.resolve(value, (msg) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg), ctx.options);
		scalar = isScalar$1(res) ? res : new Scalar(res);
	} catch (error) {
		const msg = error instanceof Error ? error.message : String(error);
		onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg);
		scalar = new Scalar(value);
	}
	scalar.range = range;
	scalar.source = value;
	if (type) scalar.type = type;
	if (tagName) scalar.tag = tagName;
	if (tag.format) scalar.format = tag.format;
	if (comment) scalar.comment = comment;
	return scalar;
}
function findScalarTagByName(schema, value, tagName, tagToken, onError) {
	if (tagName === "!") return schema[SCALAR$1];
	const matchWithTest = [];
	for (const tag of schema.tags) if (!tag.collection && tag.tag === tagName) {
		if (tag.default && tag.test) matchWithTest.push(tag);
		else return tag;
	}
	for (const tag of matchWithTest) if (tag.test?.test(value)) return tag;
	const kt = schema.knownTags[tagName];
	if (kt && !kt.collection) {
		schema.tags.push(Object.assign({}, kt, {
			default: false,
			test: void 0
		}));
		return kt;
	}
	onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
	return schema[SCALAR$1];
}
function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
	const tag = schema.tags.find((tag) => (tag.default === true || atKey && tag.default === "key") && tag.test?.test(value)) || schema[SCALAR$1];
	if (schema.compat) {
		const compat = schema.compat.find((tag) => tag.default && tag.test?.test(value)) ?? schema[SCALAR$1];
		if (tag.tag !== compat.tag) onError(token, "TAG_RESOLVE_FAILED", `Value may be parsed as either ${directives.tagString(tag.tag)} or ${directives.tagString(compat.tag)}`, true);
	}
	return tag;
}
var init_compose_scalar = __esmMin((() => {
	init_identity();
	init_Scalar();
	init_resolve_block_scalar();
	init_resolve_flow_scalar();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/util-empty-scalar-position.js
function emptyScalarPosition(offset, before, pos) {
	if (before) {
		pos ?? (pos = before.length);
		for (let i = pos - 1; i >= 0; --i) {
			let st = before[i];
			switch (st.type) {
				case "space":
				case "comment":
				case "newline":
					offset -= st.source.length;
					continue;
			}
			st = before[++i];
			while (st?.type === "space") {
				offset += st.source.length;
				st = before[++i];
			}
			break;
		}
	}
	return offset;
}
var init_util_empty_scalar_position = __esmMin((() => {}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-node.js
function composeNode(ctx, token, props, onError) {
	const atKey = ctx.atKey;
	const { spaceBefore, comment, anchor, tag } = props;
	let node;
	let isSrcToken = true;
	switch (token.type) {
		case "alias":
			node = composeAlias(ctx, token, onError);
			if (anchor || tag) onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
			break;
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "block-scalar":
			node = composeScalar(ctx, token, tag, onError);
			if (anchor) node.anchor = anchor.source.substring(1);
			break;
		case "block-map":
		case "block-seq":
		case "flow-collection":
			try {
				node = composeCollection(CN, ctx, token, props, onError);
				if (anchor) node.anchor = anchor.source.substring(1);
			} catch (error) {
				onError(token, "RESOURCE_EXHAUSTION", error instanceof Error ? error.message : String(error));
			}
			break;
		default:
			onError(token, "UNEXPECTED_TOKEN", token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`);
			isSrcToken = false;
	}
	node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
	if (anchor && node.anchor === "") onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
	if (atKey && ctx.options.stringKeys && (!isScalar$1(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) onError(tag ?? token, "NON_STRING_KEY", "With stringKeys, all keys must be strings");
	if (spaceBefore) node.spaceBefore = true;
	if (comment) {
		if (token.type === "scalar" && token.source === "") node.comment = comment;
		else node.commentBefore = comment;
	}
	if (ctx.options.keepSourceTokens && isSrcToken) node.srcToken = token;
	return node;
}
function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
	const node = composeScalar(ctx, {
		type: "scalar",
		offset: emptyScalarPosition(offset, before, pos),
		indent: -1,
		source: ""
	}, tag, onError);
	if (anchor) {
		node.anchor = anchor.source.substring(1);
		if (node.anchor === "") onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
	}
	if (spaceBefore) node.spaceBefore = true;
	if (comment) {
		node.comment = comment;
		node.range[2] = end;
	}
	return node;
}
function composeAlias({ options }, { offset, source, end }, onError) {
	const alias = new Alias(source.substring(1));
	if (alias.source === "") onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
	if (alias.source.endsWith(":")) onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
	const valueEnd = offset + source.length;
	const re = resolveEnd(end, valueEnd, options.strict, onError);
	alias.range = [
		offset,
		valueEnd,
		re.offset
	];
	if (re.comment) alias.comment = re.comment;
	return alias;
}
var CN;
var init_compose_node = __esmMin((() => {
	init_Alias();
	init_identity();
	init_compose_collection();
	init_compose_scalar();
	init_resolve_end();
	init_util_empty_scalar_position();
	CN = {
		composeNode,
		composeEmptyNode
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/compose-doc.js
function composeDoc(options, directives, { offset, start, value, end }, onError) {
	const opts = Object.assign({ _directives: directives }, options);
	const doc = new Document(void 0, opts);
	const ctx = {
		atKey: false,
		atRoot: true,
		directives: doc.directives,
		options: doc.options,
		schema: doc.schema
	};
	const props = resolveProps(start, {
		indicator: "doc-start",
		next: value ?? end?.[0],
		offset,
		onError,
		parentIndent: 0,
		startOnNewline: true
	});
	if (props.found) {
		doc.directives.docStart = true;
		if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline) onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
	}
	doc.contents = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
	const contentEnd = doc.contents.range[2];
	const re = resolveEnd(end, contentEnd, false, onError);
	if (re.comment) doc.comment = re.comment;
	doc.range = [
		offset,
		contentEnd,
		re.offset
	];
	return doc;
}
var init_compose_doc = __esmMin((() => {
	init_Document();
	init_compose_node();
	init_resolve_end();
	init_resolve_props();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/compose/composer.js
function getErrorPos(src) {
	if (typeof src === "number") return [src, src + 1];
	if (Array.isArray(src)) return src.length === 2 ? src : [src[0], src[1]];
	const { offset, source } = src;
	return [offset, offset + (typeof source === "string" ? source.length : 1)];
}
function parsePrelude(prelude) {
	let comment = "";
	let atComment = false;
	let afterEmptyLine = false;
	for (let i = 0; i < prelude.length; ++i) {
		const source = prelude[i];
		switch (source[0]) {
			case "#":
				comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
				atComment = true;
				afterEmptyLine = false;
				break;
			case "%":
				if (prelude[i + 1]?.[0] !== "#") i += 1;
				atComment = false;
				break;
			default:
				if (!atComment) afterEmptyLine = true;
				atComment = false;
		}
	}
	return {
		comment,
		afterEmptyLine
	};
}
var Composer;
var init_composer = __esmMin((() => {
	init_directives();
	init_Document();
	init_errors();
	init_identity();
	init_compose_doc();
	init_resolve_end();
	Composer = class {
		constructor(options = {}) {
			this.doc = null;
			this.atDirectives = false;
			this.prelude = [];
			this.errors = [];
			this.warnings = [];
			this.onError = (source, code, message, warning) => {
				const pos = getErrorPos(source);
				if (warning) this.warnings.push(new YAMLWarning(pos, code, message));
				else this.errors.push(new YAMLParseError(pos, code, message));
			};
			this.directives = new Directives({ version: options.version || "1.2" });
			this.options = options;
		}
		decorate(doc, afterDoc) {
			const { comment, afterEmptyLine } = parsePrelude(this.prelude);
			if (comment) {
				const dc = doc.contents;
				if (afterDoc) doc.comment = doc.comment ? `${doc.comment}\n${comment}` : comment;
				else if (afterEmptyLine || doc.directives.docStart || !dc) doc.commentBefore = comment;
				else if (isCollection$1(dc) && !dc.flow && dc.items.length > 0) {
					let it = dc.items[0];
					if (isPair(it)) it = it.key;
					const cb = it.commentBefore;
					it.commentBefore = cb ? `${comment}\n${cb}` : comment;
				} else {
					const cb = dc.commentBefore;
					dc.commentBefore = cb ? `${comment}\n${cb}` : comment;
				}
			}
			if (afterDoc) {
				for (let i = 0; i < this.errors.length; ++i) doc.errors.push(this.errors[i]);
				for (let i = 0; i < this.warnings.length; ++i) doc.warnings.push(this.warnings[i]);
			} else {
				doc.errors = this.errors;
				doc.warnings = this.warnings;
			}
			this.prelude = [];
			this.errors = [];
			this.warnings = [];
		}
		/**
		* Current stream status information.
		*
		* Mostly useful at the end of input for an empty stream.
		*/
		streamInfo() {
			return {
				comment: parsePrelude(this.prelude).comment,
				directives: this.directives,
				errors: this.errors,
				warnings: this.warnings
			};
		}
		/**
		* Compose tokens into documents.
		*
		* @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
		* @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
		*/
		*compose(tokens, forceDoc = false, endOffset = -1) {
			for (const token of tokens) yield* this.next(token);
			yield* this.end(forceDoc, endOffset);
		}
		/** Advance the composer by one CST token. */
		*next(token) {
			switch (token.type) {
				case "directive":
					this.directives.add(token.source, (offset, message, warning) => {
						const pos = getErrorPos(token);
						pos[0] += offset;
						this.onError(pos, "BAD_DIRECTIVE", message, warning);
					});
					this.prelude.push(token.source);
					this.atDirectives = true;
					break;
				case "document": {
					const doc = composeDoc(this.options, this.directives, token, this.onError);
					if (this.atDirectives && !doc.directives.docStart) this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
					this.decorate(doc, false);
					if (this.doc) yield this.doc;
					this.doc = doc;
					this.atDirectives = false;
					break;
				}
				case "byte-order-mark":
				case "space": break;
				case "comment":
				case "newline":
					this.prelude.push(token.source);
					break;
				case "error": {
					const msg = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
					const error = new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg);
					if (this.atDirectives || !this.doc) this.errors.push(error);
					else this.doc.errors.push(error);
					break;
				}
				case "doc-end": {
					if (!this.doc) {
						this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", "Unexpected doc-end without preceding document"));
						break;
					}
					this.doc.directives.docEnd = true;
					const end = resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
					this.decorate(this.doc, true);
					if (end.comment) {
						const dc = this.doc.comment;
						this.doc.comment = dc ? `${dc}\n${end.comment}` : end.comment;
					}
					this.doc.range[2] = end.offset;
					break;
				}
				default: this.errors.push(new YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
			}
		}
		/**
		* Call at end of input to yield any remaining document.
		*
		* @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
		* @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
		*/
		*end(forceDoc = false, endOffset = -1) {
			if (this.doc) {
				this.decorate(this.doc, true);
				yield this.doc;
				this.doc = null;
			} else if (forceDoc) {
				const opts = Object.assign({ _directives: this.directives }, this.options);
				const doc = new Document(void 0, opts);
				if (this.atDirectives) this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
				doc.range = [
					0,
					endOffset,
					endOffset
				];
				this.decorate(doc, false);
				yield doc;
			}
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst-scalar.js
function resolveAsScalar(token, strict = true, onError) {
	if (token) {
		const _onError = (pos, code, message) => {
			const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
			if (onError) onError(offset, code, message);
			else throw new YAMLParseError([offset, offset + 1], code, message);
		};
		switch (token.type) {
			case "scalar":
			case "single-quoted-scalar":
			case "double-quoted-scalar": return resolveFlowScalar(token, strict, _onError);
			case "block-scalar": return resolveBlockScalar({ options: { strict } }, token, _onError);
		}
	}
	return null;
}
/**
* Create a new scalar token with `value`
*
* Values that represent an actual string but may be parsed as a different type should use a `type` other than `'PLAIN'`,
* as this function does not support any schema operations and won't check for such conflicts.
*
* @param value The string representation of the value, which will have its content properly indented.
* @param context.end Comments and whitespace after the end of the value, or after the block scalar header. If undefined, a newline will be added.
* @param context.implicitKey Being within an implicit key may affect the resolved type of the token's value.
* @param context.indent The indent level of the token.
* @param context.inFlow Is this scalar within a flow collection? This may affect the resolved type of the token's value.
* @param context.offset The offset position of the token.
* @param context.type The preferred type of the scalar token. If undefined, the previous type of the `token` will be used, defaulting to `'PLAIN'`.
*/
function createScalarToken(value, context) {
	const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
	const source = stringifyString({
		type,
		value
	}, {
		implicitKey,
		indent: indent > 0 ? " ".repeat(indent) : "",
		inFlow,
		options: {
			blockQuote: true,
			lineWidth: -1
		}
	});
	const end = context.end ?? [{
		type: "newline",
		offset: -1,
		indent,
		source: "\n"
	}];
	switch (source[0]) {
		case "|":
		case ">": {
			const he = source.indexOf("\n");
			const head = source.substring(0, he);
			const body = source.substring(he + 1) + "\n";
			const props = [{
				type: "block-scalar-header",
				offset,
				indent,
				source: head
			}];
			if (!addEndtoBlockProps(props, end)) props.push({
				type: "newline",
				offset: -1,
				indent,
				source: "\n"
			});
			return {
				type: "block-scalar",
				offset,
				indent,
				props,
				source: body
			};
		}
		case "\"": return {
			type: "double-quoted-scalar",
			offset,
			indent,
			source,
			end
		};
		case "'": return {
			type: "single-quoted-scalar",
			offset,
			indent,
			source,
			end
		};
		default: return {
			type: "scalar",
			offset,
			indent,
			source,
			end
		};
	}
}
/**
* Set the value of `token` to the given string `value`, overwriting any previous contents and type that it may have.
*
* Best efforts are made to retain any comments previously associated with the `token`,
* though all contents within a collection's `items` will be overwritten.
*
* Values that represent an actual string but may be parsed as a different type should use a `type` other than `'PLAIN'`,
* as this function does not support any schema operations and won't check for such conflicts.
*
* @param token Any token. If it does not include an `indent` value, the value will be stringified as if it were an implicit key.
* @param value The string representation of the value, which will have its content properly indented.
* @param context.afterKey In most cases, values after a key should have an additional level of indentation.
* @param context.implicitKey Being within an implicit key may affect the resolved type of the token's value.
* @param context.inFlow Being within a flow collection may affect the resolved type of the token's value.
* @param context.type The preferred type of the scalar token. If undefined, the previous type of the `token` will be used, defaulting to `'PLAIN'`.
*/
function setScalarValue(token, value, context = {}) {
	let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
	let indent = "indent" in token ? token.indent : null;
	if (afterKey && typeof indent === "number") indent += 2;
	if (!type) switch (token.type) {
		case "single-quoted-scalar":
			type = "QUOTE_SINGLE";
			break;
		case "double-quoted-scalar":
			type = "QUOTE_DOUBLE";
			break;
		case "block-scalar": {
			const header = token.props[0];
			if (header.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
			type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
			break;
		}
		default: type = "PLAIN";
	}
	const source = stringifyString({
		type,
		value
	}, {
		implicitKey: implicitKey || indent === null,
		indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
		inFlow,
		options: {
			blockQuote: true,
			lineWidth: -1
		}
	});
	switch (source[0]) {
		case "|":
		case ">":
			setBlockScalarValue(token, source);
			break;
		case "\"":
			setFlowScalarValue(token, source, "double-quoted-scalar");
			break;
		case "'":
			setFlowScalarValue(token, source, "single-quoted-scalar");
			break;
		default: setFlowScalarValue(token, source, "scalar");
	}
}
function setBlockScalarValue(token, source) {
	const he = source.indexOf("\n");
	const head = source.substring(0, he);
	const body = source.substring(he + 1) + "\n";
	if (token.type === "block-scalar") {
		const header = token.props[0];
		if (header.type !== "block-scalar-header") throw new Error("Invalid block scalar header");
		header.source = head;
		token.source = body;
	} else {
		const { offset } = token;
		const indent = "indent" in token ? token.indent : -1;
		const props = [{
			type: "block-scalar-header",
			offset,
			indent,
			source: head
		}];
		if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0)) props.push({
			type: "newline",
			offset: -1,
			indent,
			source: "\n"
		});
		for (const key of Object.keys(token)) if (key !== "type" && key !== "offset") delete token[key];
		Object.assign(token, {
			type: "block-scalar",
			indent,
			props,
			source: body
		});
	}
}
/** @returns `true` if last token is a newline */
function addEndtoBlockProps(props, end) {
	if (end) for (const st of end) switch (st.type) {
		case "space":
		case "comment":
			props.push(st);
			break;
		case "newline":
			props.push(st);
			return true;
	}
	return false;
}
function setFlowScalarValue(token, source, type) {
	switch (token.type) {
		case "scalar":
		case "double-quoted-scalar":
		case "single-quoted-scalar":
			token.type = type;
			token.source = source;
			break;
		case "block-scalar": {
			const end = token.props.slice(1);
			let oa = source.length;
			if (token.props[0].type === "block-scalar-header") oa -= token.props[0].source.length;
			for (const tok of end) tok.offset += oa;
			delete token.props;
			Object.assign(token, {
				type,
				source,
				end
			});
			break;
		}
		case "block-map":
		case "block-seq": {
			const nl = {
				type: "newline",
				offset: token.offset + source.length,
				indent: token.indent,
				source: "\n"
			};
			delete token.items;
			Object.assign(token, {
				type,
				source,
				end: [nl]
			});
			break;
		}
		default: {
			const indent = "indent" in token ? token.indent : -1;
			const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
			for (const key of Object.keys(token)) if (key !== "type" && key !== "offset") delete token[key];
			Object.assign(token, {
				type,
				indent,
				source,
				end
			});
		}
	}
}
var init_cst_scalar = __esmMin((() => {
	init_resolve_block_scalar();
	init_resolve_flow_scalar();
	init_errors();
	init_stringifyString();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst-stringify.js
function stringifyToken(token) {
	switch (token.type) {
		case "block-scalar": {
			let res = "";
			for (const tok of token.props) res += stringifyToken(tok);
			return res + token.source;
		}
		case "block-map":
		case "block-seq": {
			let res = "";
			for (const item of token.items) res += stringifyItem(item);
			return res;
		}
		case "flow-collection": {
			let res = token.start.source;
			for (const item of token.items) res += stringifyItem(item);
			for (const st of token.end) res += st.source;
			return res;
		}
		case "document": {
			let res = stringifyItem(token);
			if (token.end) for (const st of token.end) res += st.source;
			return res;
		}
		default: {
			let res = token.source;
			if ("end" in token && token.end) for (const st of token.end) res += st.source;
			return res;
		}
	}
}
function stringifyItem({ start, key, sep, value }) {
	let res = "";
	for (const st of start) res += st.source;
	if (key) res += stringifyToken(key);
	if (sep) for (const st of sep) res += st.source;
	if (value) res += stringifyToken(value);
	return res;
}
var stringify$3;
var init_cst_stringify = __esmMin((() => {
	stringify$3 = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst-visit.js
/**
* Apply a visitor to a CST document or item.
*
* Walks through the tree (depth-first) starting from the root, calling a
* `visitor` function with two arguments when entering each item:
*   - `item`: The current item, which included the following members:
*     - `start: SourceToken[]` – Source tokens before the key or value,
*       possibly including its anchor or tag.
*     - `key?: Token | null` – Set for pair values. May then be `null`, if
*       the key before the `:` separator is empty.
*     - `sep?: SourceToken[]` – Source tokens between the key and the value,
*       which should include the `:` map value indicator if `value` is set.
*     - `value?: Token` – The value of a sequence item, or of a map pair.
*   - `path`: The steps from the root to the current node, as an array of
*     `['key' | 'value', number]` tuples.
*
* The return value of the visitor may be used to control the traversal:
*   - `undefined` (default): Do nothing and continue
*   - `visit.SKIP`: Do not visit the children of this token, continue with
*      next sibling
*   - `visit.BREAK`: Terminate traversal completely
*   - `visit.REMOVE`: Remove the current item, then continue with the next one
*   - `number`: Set the index of the next step. This is useful especially if
*     the index of the current token has changed.
*   - `function`: Define the next visitor for this item. After the original
*     visitor is called on item entry, next visitors are called after handling
*     a non-empty `key` and when exiting the item.
*/
function visit(cst, visitor) {
	if ("type" in cst && cst.type === "document") cst = {
		start: cst.start,
		value: cst.value
	};
	_visit(Object.freeze([]), cst, visitor);
}
function _visit(path, item, visitor) {
	let ctrl = visitor(item, path);
	if (typeof ctrl === "symbol") return ctrl;
	for (const field of ["key", "value"]) {
		const token = item[field];
		if (token && "items" in token) {
			for (let i = 0; i < token.items.length; ++i) {
				const ci = _visit(Object.freeze(path.concat([[field, i]])), token.items[i], visitor);
				if (typeof ci === "number") i = ci - 1;
				else if (ci === BREAK) return BREAK;
				else if (ci === REMOVE) {
					token.items.splice(i, 1);
					i -= 1;
				}
			}
			if (typeof ctrl === "function" && field === "key") ctrl = ctrl(item, path);
		}
	}
	return typeof ctrl === "function" ? ctrl(item, path) : ctrl;
}
var BREAK, SKIP, REMOVE;
var init_cst_visit = __esmMin((() => {
	BREAK = Symbol("break visit");
	SKIP = Symbol("skip children");
	REMOVE = Symbol("remove item");
	/** Terminate visit traversal completely */
	visit.BREAK = BREAK;
	/** Do not visit the children of the current item */
	visit.SKIP = SKIP;
	/** Remove the current item */
	visit.REMOVE = REMOVE;
	/** Find the item at `path` from `cst` as the root */
	visit.itemAtPath = (cst, path) => {
		let item = cst;
		for (const [field, index] of path) {
			const tok = item?.[field];
			if (tok && "items" in tok) item = tok.items[index];
			else return void 0;
		}
		return item;
	};
	/**
	* Get the immediate parent collection of the item at `path` from `cst` as the root.
	*
	* Throws an error if the collection is not found, which should never happen if the item itself exists.
	*/
	visit.parentCollection = (cst, path) => {
		const parent = visit.itemAtPath(cst, path.slice(0, -1));
		const field = path[path.length - 1][0];
		const coll = parent?.[field];
		if (coll && "items" in coll) return coll;
		throw new Error("Parent collection not found");
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/cst.js
var cst_exports = /* @__PURE__ */ __exportAll({
	BOM: () => "﻿",
	DOCUMENT: () => "",
	FLOW_END: () => "",
	SCALAR: () => "",
	createScalarToken: () => createScalarToken,
	isCollection: () => isCollection,
	isScalar: () => isScalar,
	prettyToken: () => prettyToken,
	resolveAsScalar: () => resolveAsScalar,
	setScalarValue: () => setScalarValue,
	stringify: () => stringify$3,
	tokenType: () => tokenType,
	visit: () => visit
});
/* istanbul ignore next */
/** Get a printable representation of a lexer token */
function prettyToken(token) {
	switch (token) {
		case "﻿": return "<BOM>";
		case "": return "<DOC>";
		case "": return "<FLOW_END>";
		case "": return "<SCALAR>";
		default: return JSON.stringify(token);
	}
}
/** Identify the type of a lexer token. May return `null` for unknown tokens. */
function tokenType(source) {
	switch (source) {
		case "﻿": return "byte-order-mark";
		case "": return "doc-mode";
		case "": return "flow-error-end";
		case "": return "scalar";
		case "---": return "doc-start";
		case "...": return "doc-end";
		case "":
		case "\n":
		case "\r\n": return "newline";
		case "-": return "seq-item-ind";
		case "?": return "explicit-key-ind";
		case ":": return "map-value-ind";
		case "{": return "flow-map-start";
		case "}": return "flow-map-end";
		case "[": return "flow-seq-start";
		case "]": return "flow-seq-end";
		case ",": return "comma";
	}
	switch (source[0]) {
		case " ":
		case "	": return "space";
		case "#": return "comment";
		case "%": return "directive-line";
		case "*": return "alias";
		case "&": return "anchor";
		case "!": return "tag";
		case "'": return "single-quoted-scalar";
		case "\"": return "double-quoted-scalar";
		case "|":
		case ">": return "block-scalar-header";
	}
	return null;
}
var isCollection, isScalar;
var init_cst = __esmMin((() => {
	init_cst_scalar();
	init_cst_stringify();
	init_cst_visit();
	isCollection = (token) => !!token && "items" in token;
	isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/lexer.js
function isEmpty$1(ch) {
	switch (ch) {
		case void 0:
		case " ":
		case "\n":
		case "\r":
		case "	": return true;
		default: return false;
	}
}
var hexDigits, tagChars, flowIndicatorChars, invalidAnchorChars, isNotAnchorChar, Lexer;
var init_lexer = __esmMin((() => {
	init_cst();
	hexDigits = /* @__PURE__ */ new Set("0123456789ABCDEFabcdef");
	tagChars = /* @__PURE__ */ new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
	flowIndicatorChars = /* @__PURE__ */ new Set(",[]{}");
	invalidAnchorChars = /* @__PURE__ */ new Set(" ,[]{}\n\r	");
	isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
	Lexer = class {
		constructor() {
			/**
			* Flag indicating whether the end of the current buffer marks the end of
			* all input
			*/
			this.atEnd = false;
			/**
			* Explicit indent set in block scalar header, as an offset from the current
			* minimum indent, so e.g. set to 1 from a header `|2+`. Set to -1 if not
			* explicitly set.
			*/
			this.blockScalarIndent = -1;
			/**
			* Block scalars that include a + (keep) chomping indicator in their header
			* include trailing empty lines, which are otherwise excluded from the
			* scalar's contents.
			*/
			this.blockScalarKeep = false;
			/** Current input */
			this.buffer = "";
			/**
			* Flag noting whether the map value indicator : can immediately follow this
			* node within a flow context.
			*/
			this.flowKey = false;
			/** Count of surrounding flow collection levels. */
			this.flowLevel = 0;
			/**
			* Minimum level of indentation required for next lines to be parsed as a
			* part of the current scalar value.
			*/
			this.indentNext = 0;
			/** Indentation level of the current line. */
			this.indentValue = 0;
			/** Position of the next \n character. */
			this.lineEndPos = null;
			/** Stores the state of the lexer if reaching the end of incpomplete input */
			this.next = null;
			/** A pointer to `buffer`; the current position of the lexer. */
			this.pos = 0;
		}
		/**
		* Generate YAML tokens from the `source` string. If `incomplete`,
		* a part of the last line may be left as a buffer for the next call.
		*
		* @returns A generator of lexical tokens
		*/
		*lex(source, incomplete = false) {
			if (source) {
				if (typeof source !== "string") throw TypeError("source is not a string");
				this.buffer = this.buffer ? this.buffer + source : source;
				this.lineEndPos = null;
			}
			this.atEnd = !incomplete;
			let next = this.next ?? "stream";
			while (next && (incomplete || this.hasChars(1))) next = yield* this.parseNext(next);
		}
		atLineEnd() {
			let i = this.pos;
			let ch = this.buffer[i];
			while (ch === " " || ch === "	") ch = this.buffer[++i];
			if (!ch || ch === "#" || ch === "\n") return true;
			if (ch === "\r") return this.buffer[i + 1] === "\n";
			return false;
		}
		charAt(n) {
			return this.buffer[this.pos + n];
		}
		continueScalar(offset) {
			let ch = this.buffer[offset];
			if (this.indentNext > 0) {
				let indent = 0;
				while (ch === " ") ch = this.buffer[++indent + offset];
				if (ch === "\r") {
					const next = this.buffer[indent + offset + 1];
					if (next === "\n" || !next && !this.atEnd) return offset + indent + 1;
				}
				return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
			}
			if (ch === "-" || ch === ".") {
				const dt = this.buffer.substr(offset, 3);
				if ((dt === "---" || dt === "...") && isEmpty$1(this.buffer[offset + 3])) return -1;
			}
			return offset;
		}
		getLine() {
			let end = this.lineEndPos;
			if (typeof end !== "number" || end !== -1 && end < this.pos) {
				end = this.buffer.indexOf("\n", this.pos);
				this.lineEndPos = end;
			}
			if (end === -1) return this.atEnd ? this.buffer.substring(this.pos) : null;
			if (this.buffer[end - 1] === "\r") end -= 1;
			return this.buffer.substring(this.pos, end);
		}
		hasChars(n) {
			return this.pos + n <= this.buffer.length;
		}
		setNext(state) {
			this.buffer = this.buffer.substring(this.pos);
			this.pos = 0;
			this.lineEndPos = null;
			this.next = state;
			return null;
		}
		peek(n) {
			return this.buffer.substr(this.pos, n);
		}
		*parseNext(next) {
			switch (next) {
				case "stream": return yield* this.parseStream();
				case "line-start": return yield* this.parseLineStart();
				case "block-start": return yield* this.parseBlockStart();
				case "doc": return yield* this.parseDocument();
				case "flow": return yield* this.parseFlowCollection();
				case "quoted-scalar": return yield* this.parseQuotedScalar();
				case "block-scalar": return yield* this.parseBlockScalar();
				case "plain-scalar": return yield* this.parsePlainScalar();
			}
		}
		*parseStream() {
			let line = this.getLine();
			if (line === null) return this.setNext("stream");
			if (line[0] === "﻿") {
				yield* this.pushCount(1);
				line = line.substring(1);
			}
			if (line[0] === "%") {
				let dirEnd = line.length;
				let cs = line.indexOf("#");
				while (cs !== -1) {
					const ch = line[cs - 1];
					if (ch === " " || ch === "	") {
						dirEnd = cs - 1;
						break;
					} else cs = line.indexOf("#", cs + 1);
				}
				while (true) {
					const ch = line[dirEnd - 1];
					if (ch === " " || ch === "	") dirEnd -= 1;
					else break;
				}
				const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
				yield* this.pushCount(line.length - n);
				this.pushNewline();
				return "stream";
			}
			if (this.atLineEnd()) {
				const sp = yield* this.pushSpaces(true);
				yield* this.pushCount(line.length - sp);
				yield* this.pushNewline();
				return "stream";
			}
			yield "";
			return yield* this.parseLineStart();
		}
		*parseLineStart() {
			const ch = this.charAt(0);
			if (!ch && !this.atEnd) return this.setNext("line-start");
			if (ch === "-" || ch === ".") {
				if (!this.atEnd && !this.hasChars(4)) return this.setNext("line-start");
				const s = this.peek(3);
				if ((s === "---" || s === "...") && isEmpty$1(this.charAt(3))) {
					yield* this.pushCount(3);
					this.indentValue = 0;
					this.indentNext = 0;
					return s === "---" ? "doc" : "stream";
				}
			}
			this.indentValue = yield* this.pushSpaces(false);
			if (this.indentNext > this.indentValue && !isEmpty$1(this.charAt(1))) this.indentNext = this.indentValue;
			return yield* this.parseBlockStart();
		}
		*parseBlockStart() {
			const [ch0, ch1] = this.peek(2);
			if (!ch1 && !this.atEnd) return this.setNext("block-start");
			if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty$1(ch1)) {
				const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
				this.indentNext = this.indentValue + 1;
				this.indentValue += n;
				return "block-start";
			}
			return "doc";
		}
		*parseDocument() {
			yield* this.pushSpaces(true);
			const line = this.getLine();
			if (line === null) return this.setNext("doc");
			let n = yield* this.pushIndicators();
			switch (line[n]) {
				case "#": yield* this.pushCount(line.length - n);
				case void 0:
					yield* this.pushNewline();
					return yield* this.parseLineStart();
				case "{":
				case "[":
					yield* this.pushCount(1);
					this.flowKey = false;
					this.flowLevel = 1;
					return "flow";
				case "}":
				case "]":
					yield* this.pushCount(1);
					return "doc";
				case "*":
					yield* this.pushUntil(isNotAnchorChar);
					return "doc";
				case "\"":
				case "'": return yield* this.parseQuotedScalar();
				case "|":
				case ">":
					n += yield* this.parseBlockScalarHeader();
					n += yield* this.pushSpaces(true);
					yield* this.pushCount(line.length - n);
					yield* this.pushNewline();
					return yield* this.parseBlockScalar();
				default: return yield* this.parsePlainScalar();
			}
		}
		*parseFlowCollection() {
			let nl, sp;
			let indent = -1;
			do {
				nl = yield* this.pushNewline();
				if (nl > 0) {
					sp = yield* this.pushSpaces(false);
					this.indentValue = indent = sp;
				} else sp = 0;
				sp += yield* this.pushSpaces(true);
			} while (nl + sp > 0);
			const line = this.getLine();
			if (line === null) return this.setNext("flow");
			if (indent !== -1 && indent < this.indentNext && line[0] !== "#" || indent === 0 && (line.startsWith("---") || line.startsWith("...")) && isEmpty$1(line[3])) {
				if (!(indent === this.indentNext - 1 && this.flowLevel === 1 && (line[0] === "]" || line[0] === "}"))) {
					this.flowLevel = 0;
					yield "";
					return yield* this.parseLineStart();
				}
			}
			let n = 0;
			while (line[n] === ",") {
				n += yield* this.pushCount(1);
				n += yield* this.pushSpaces(true);
				this.flowKey = false;
			}
			n += yield* this.pushIndicators();
			switch (line[n]) {
				case void 0: return "flow";
				case "#":
					yield* this.pushCount(line.length - n);
					return "flow";
				case "{":
				case "[":
					yield* this.pushCount(1);
					this.flowKey = false;
					this.flowLevel += 1;
					return "flow";
				case "}":
				case "]":
					yield* this.pushCount(1);
					this.flowKey = true;
					this.flowLevel -= 1;
					return this.flowLevel ? "flow" : "doc";
				case "*":
					yield* this.pushUntil(isNotAnchorChar);
					return "flow";
				case "\"":
				case "'":
					this.flowKey = true;
					return yield* this.parseQuotedScalar();
				case ":": {
					const next = this.charAt(1);
					if (this.flowKey || isEmpty$1(next) || next === ",") {
						this.flowKey = false;
						yield* this.pushCount(1);
						yield* this.pushSpaces(true);
						return "flow";
					}
				}
				default:
					this.flowKey = false;
					return yield* this.parsePlainScalar();
			}
		}
		*parseQuotedScalar() {
			const quote = this.charAt(0);
			let end = this.buffer.indexOf(quote, this.pos + 1);
			if (quote === "'") while (end !== -1 && this.buffer[end + 1] === "'") end = this.buffer.indexOf("'", end + 2);
			else while (end !== -1) {
				let n = 0;
				while (this.buffer[end - 1 - n] === "\\") n += 1;
				if (n % 2 === 0) break;
				end = this.buffer.indexOf("\"", end + 1);
			}
			const qb = this.buffer.substring(0, end);
			let nl = qb.indexOf("\n", this.pos);
			if (nl !== -1) {
				while (nl !== -1) {
					const cs = this.continueScalar(nl + 1);
					if (cs === -1) break;
					nl = qb.indexOf("\n", cs);
				}
				if (nl !== -1) end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
			}
			if (end === -1) {
				if (!this.atEnd) return this.setNext("quoted-scalar");
				end = this.buffer.length;
			}
			yield* this.pushToIndex(end + 1, false);
			return this.flowLevel ? "flow" : "doc";
		}
		*parseBlockScalarHeader() {
			this.blockScalarIndent = -1;
			this.blockScalarKeep = false;
			let i = this.pos;
			while (true) {
				const ch = this.buffer[++i];
				if (ch === "+") this.blockScalarKeep = true;
				else if (ch > "0" && ch <= "9") this.blockScalarIndent = Number(ch) - 1;
				else if (ch !== "-") break;
			}
			return yield* this.pushUntil((ch) => isEmpty$1(ch) || ch === "#");
		}
		*parseBlockScalar() {
			let nl = this.pos - 1;
			let indent = 0;
			let ch;
			loop: for (let i = this.pos; ch = this.buffer[i]; ++i) switch (ch) {
				case " ":
					indent += 1;
					break;
				case "\n":
					nl = i;
					indent = 0;
					break;
				case "\r": {
					const next = this.buffer[i + 1];
					if (!next && !this.atEnd) return this.setNext("block-scalar");
					if (next === "\n") break;
				}
				default: break loop;
			}
			if (!ch && !this.atEnd) return this.setNext("block-scalar");
			if (indent >= this.indentNext) {
				if (this.blockScalarIndent === -1) this.indentNext = indent;
				else this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
				do {
					const cs = this.continueScalar(nl + 1);
					if (cs === -1) break;
					nl = this.buffer.indexOf("\n", cs);
				} while (nl !== -1);
				if (nl === -1) {
					if (!this.atEnd) return this.setNext("block-scalar");
					nl = this.buffer.length;
				}
			}
			let i = nl + 1;
			ch = this.buffer[i];
			while (ch === " ") ch = this.buffer[++i];
			if (ch === "	") {
				while (ch === "	" || ch === " " || ch === "\r" || ch === "\n") ch = this.buffer[++i];
				nl = i - 1;
			} else if (!this.blockScalarKeep) do {
				let i = nl - 1;
				let ch = this.buffer[i];
				if (ch === "\r") ch = this.buffer[--i];
				const lastChar = i;
				while (ch === " ") ch = this.buffer[--i];
				if (ch === "\n" && i >= this.pos && i + 1 + indent > lastChar) nl = i;
				else break;
			} while (true);
			yield "";
			yield* this.pushToIndex(nl + 1, true);
			return yield* this.parseLineStart();
		}
		*parsePlainScalar() {
			const inFlow = this.flowLevel > 0;
			let end = this.pos - 1;
			let i = this.pos - 1;
			let ch;
			while (ch = this.buffer[++i]) if (ch === ":") {
				const next = this.buffer[i + 1];
				if (isEmpty$1(next) || inFlow && flowIndicatorChars.has(next)) break;
				end = i;
			} else if (isEmpty$1(ch)) {
				let next = this.buffer[i + 1];
				if (ch === "\r") {
					if (next === "\n") {
						i += 1;
						ch = "\n";
						next = this.buffer[i + 1];
					} else end = i;
				}
				if (next === "#" || inFlow && flowIndicatorChars.has(next)) break;
				if (ch === "\n") {
					const cs = this.continueScalar(i + 1);
					if (cs === -1) break;
					i = Math.max(i, cs - 2);
				}
			} else {
				if (inFlow && flowIndicatorChars.has(ch)) break;
				end = i;
			}
			if (!ch && !this.atEnd) return this.setNext("plain-scalar");
			yield "";
			yield* this.pushToIndex(end + 1, true);
			return inFlow ? "flow" : "doc";
		}
		*pushCount(n) {
			if (n > 0) {
				yield this.buffer.substr(this.pos, n);
				this.pos += n;
				return n;
			}
			return 0;
		}
		*pushToIndex(i, allowEmpty) {
			const s = this.buffer.slice(this.pos, i);
			if (s) {
				yield s;
				this.pos += s.length;
				return s.length;
			} else if (allowEmpty) yield "";
			return 0;
		}
		*pushIndicators() {
			let n = 0;
			loop: while (true) {
				switch (this.charAt(0)) {
					case "!":
						n += yield* this.pushTag();
						n += yield* this.pushSpaces(true);
						continue loop;
					case "&":
						n += yield* this.pushUntil(isNotAnchorChar);
						n += yield* this.pushSpaces(true);
						continue loop;
					case "-":
					case "?":
					case ":": {
						const inFlow = this.flowLevel > 0;
						const ch1 = this.charAt(1);
						if (isEmpty$1(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
							if (!inFlow) this.indentNext = this.indentValue + 1;
							else if (this.flowKey) this.flowKey = false;
							n += yield* this.pushCount(1);
							n += yield* this.pushSpaces(true);
							continue loop;
						}
					}
				}
				break loop;
			}
			return n;
		}
		*pushTag() {
			if (this.charAt(1) === "<") {
				let i = this.pos + 2;
				let ch = this.buffer[i];
				while (!isEmpty$1(ch) && ch !== ">") ch = this.buffer[++i];
				return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
			} else {
				let i = this.pos + 1;
				let ch = this.buffer[i];
				while (ch) if (tagChars.has(ch)) ch = this.buffer[++i];
				else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) ch = this.buffer[i += 3];
				else break;
				return yield* this.pushToIndex(i, false);
			}
		}
		*pushNewline() {
			const ch = this.buffer[this.pos];
			if (ch === "\n") return yield* this.pushCount(1);
			else if (ch === "\r" && this.charAt(1) === "\n") return yield* this.pushCount(2);
			else return 0;
		}
		*pushSpaces(allowTabs) {
			let i = this.pos - 1;
			let ch;
			do
				ch = this.buffer[++i];
			while (ch === " " || allowTabs && ch === "	");
			const n = i - this.pos;
			if (n > 0) {
				yield this.buffer.substr(this.pos, n);
				this.pos = i;
			}
			return n;
		}
		*pushUntil(test) {
			let i = this.pos;
			let ch = this.buffer[i];
			while (!test(ch)) ch = this.buffer[++i];
			return yield* this.pushToIndex(i, false);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/line-counter.js
var LineCounter;
var init_line_counter = __esmMin((() => {
	LineCounter = class {
		constructor() {
			this.lineStarts = [];
			/**
			* Should be called in ascending order. Otherwise, call
			* `lineCounter.lineStarts.sort()` before calling `linePos()`.
			*/
			this.addNewLine = (offset) => this.lineStarts.push(offset);
			/**
			* Performs a binary search and returns the 1-indexed { line, col }
			* position of `offset`. If `line === 0`, `addNewLine` has never been
			* called or `offset` is before the first known newline.
			*/
			this.linePos = (offset) => {
				let low = 0;
				let high = this.lineStarts.length;
				while (low < high) {
					const mid = low + high >> 1;
					if (this.lineStarts[mid] < offset) low = mid + 1;
					else high = mid;
				}
				if (this.lineStarts[low] === offset) return {
					line: low + 1,
					col: 1
				};
				if (low === 0) return {
					line: 0,
					col: offset
				};
				const start = this.lineStarts[low - 1];
				return {
					line: low,
					col: offset - start + 1
				};
			};
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/parse/parser.js
function includesToken(list, type) {
	for (let i = 0; i < list.length; ++i) if (list[i].type === type) return true;
	return false;
}
function findNonEmptyIndex(list) {
	for (let i = 0; i < list.length; ++i) switch (list[i].type) {
		case "space":
		case "comment":
		case "newline": break;
		default: return i;
	}
	return -1;
}
function isFlowToken(token) {
	switch (token?.type) {
		case "alias":
		case "scalar":
		case "single-quoted-scalar":
		case "double-quoted-scalar":
		case "flow-collection": return true;
		default: return false;
	}
}
function getPrevProps(parent) {
	switch (parent.type) {
		case "document": return parent.start;
		case "block-map": {
			const it = parent.items[parent.items.length - 1];
			return it.sep ?? it.start;
		}
		case "block-seq": return parent.items[parent.items.length - 1].start;
		/* istanbul ignore next should not happen */
		default: return [];
	}
}
/** Note: May modify input array */
function getFirstKeyStartProps(prev) {
	if (prev.length === 0) return [];
	let i = prev.length;
	loop: while (--i >= 0) switch (prev[i].type) {
		case "doc-start":
		case "explicit-key-ind":
		case "map-value-ind":
		case "seq-item-ind":
		case "newline": break loop;
	}
	while (prev[++i]?.type === "space");
	return prev.splice(i, prev.length);
}
function arrayPushArray(target, source) {
	if (source.length < 1e5) Array.prototype.push.apply(target, source);
	else for (let i = 0; i < source.length; ++i) target.push(source[i]);
}
function fixFlowSeqItems(fc) {
	if (fc.start.type === "flow-seq-start") {
		for (const it of fc.items) if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
			if (it.key) it.value = it.key;
			delete it.key;
			if (isFlowToken(it.value)) {
				if (it.value.end) arrayPushArray(it.value.end, it.sep);
				else it.value.end = it.sep;
			} else arrayPushArray(it.start, it.sep);
			delete it.sep;
		}
	}
}
var Parser$1;
var init_parser = __esmMin((() => {
	init_cst();
	init_lexer();
	Parser$1 = class {
		/**
		* @param onNewLine - If defined, called separately with the start position of
		*   each new line (in `parse()`, including the start of input).
		*/
		constructor(onNewLine) {
			/** If true, space and sequence indicators count as indentation */
			this.atNewLine = true;
			/** If true, next token is a scalar value */
			this.atScalar = false;
			/** Current indentation level */
			this.indent = 0;
			/** Current offset since the start of parsing */
			this.offset = 0;
			/** On the same line with a block map key */
			this.onKeyLine = false;
			/** Top indicates the node that's currently being built */
			this.stack = [];
			/** The source of the current token, set in parse() */
			this.source = "";
			/** The type of the current token, set in parse() */
			this.type = "";
			this.lexer = new Lexer();
			this.onNewLine = onNewLine;
		}
		/**
		* Parse `source` as a YAML stream.
		* If `incomplete`, a part of the last line may be left as a buffer for the next call.
		*
		* Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
		*
		* @returns A generator of tokens representing each directive, document, and other structure.
		*/
		*parse(source, incomplete = false) {
			if (this.onNewLine && this.offset === 0) this.onNewLine(0);
			for (const lexeme of this.lexer.lex(source, incomplete)) yield* this.next(lexeme);
			if (!incomplete) yield* this.end();
		}
		/**
		* Advance the parser by the `source` of one lexical token.
		*/
		*next(source) {
			this.source = source;
			if (this.atScalar) {
				this.atScalar = false;
				yield* this.step();
				this.offset += source.length;
				return;
			}
			const type = tokenType(source);
			if (!type) {
				const message = `Not a YAML token: ${source}`;
				yield* this.pop({
					type: "error",
					offset: this.offset,
					message,
					source
				});
				this.offset += source.length;
			} else if (type === "scalar") {
				this.atNewLine = false;
				this.atScalar = true;
				this.type = "scalar";
			} else {
				this.type = type;
				yield* this.step();
				switch (type) {
					case "newline":
						this.atNewLine = true;
						this.indent = 0;
						if (this.onNewLine) this.onNewLine(this.offset + source.length);
						break;
					case "space":
						if (this.atNewLine && source[0] === " ") this.indent += source.length;
						break;
					case "explicit-key-ind":
					case "map-value-ind":
					case "seq-item-ind":
						if (this.atNewLine) this.indent += source.length;
						break;
					case "doc-mode":
					case "flow-error-end": return;
					default: this.atNewLine = false;
				}
				this.offset += source.length;
			}
		}
		/** Call at end of input to push out any remaining constructions */
		*end() {
			while (this.stack.length > 0) yield* this.pop();
		}
		get sourceToken() {
			return {
				type: this.type,
				offset: this.offset,
				indent: this.indent,
				source: this.source
			};
		}
		*step() {
			const top = this.peek(1);
			if (this.type === "doc-end" && top?.type !== "doc-end") {
				while (this.stack.length > 0) yield* this.pop();
				this.stack.push({
					type: "doc-end",
					offset: this.offset,
					source: this.source
				});
				return;
			}
			if (!top) return yield* this.stream();
			switch (top.type) {
				case "document": return yield* this.document(top);
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": return yield* this.scalar(top);
				case "block-scalar": return yield* this.blockScalar(top);
				case "block-map": return yield* this.blockMap(top);
				case "block-seq": return yield* this.blockSequence(top);
				case "flow-collection": return yield* this.flowCollection(top);
				case "doc-end": return yield* this.documentEnd(top);
			}
			/* istanbul ignore next should not happen */
			yield* this.pop();
		}
		peek(n) {
			return this.stack[this.stack.length - n];
		}
		*pop(error) {
			const token = error ?? this.stack.pop();
			/* istanbul ignore if should not happen */
			if (!token) yield {
				type: "error",
				offset: this.offset,
				source: "",
				message: "Tried to pop an empty stack"
			};
			else if (this.stack.length === 0) yield token;
			else {
				const top = this.peek(1);
				if (token.type === "block-scalar") token.indent = "indent" in top ? top.indent : 0;
				else if (token.type === "flow-collection" && top.type === "document") token.indent = 0;
				if (token.type === "flow-collection") fixFlowSeqItems(token);
				switch (top.type) {
					case "document":
						top.value = token;
						break;
					case "block-scalar":
						top.props.push(token);
						break;
					case "block-map": {
						const it = top.items[top.items.length - 1];
						if (it.value) {
							top.items.push({
								start: [],
								key: token,
								sep: []
							});
							this.onKeyLine = true;
							return;
						} else if (it.sep) it.value = token;
						else {
							Object.assign(it, {
								key: token,
								sep: []
							});
							this.onKeyLine = !it.explicitKey;
							return;
						}
						break;
					}
					case "block-seq": {
						const it = top.items[top.items.length - 1];
						if (it.value) top.items.push({
							start: [],
							value: token
						});
						else it.value = token;
						break;
					}
					case "flow-collection": {
						const it = top.items[top.items.length - 1];
						if (!it || it.value) top.items.push({
							start: [],
							key: token,
							sep: []
						});
						else if (it.sep) it.value = token;
						else Object.assign(it, {
							key: token,
							sep: []
						});
						return;
					}
					/* istanbul ignore next should not happen */
					default:
						yield* this.pop();
						yield* this.pop(token);
				}
				if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
					const last = token.items[token.items.length - 1];
					if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
						if (top.type === "document") top.end = last.start;
						else top.items.push({ start: last.start });
						token.items.splice(-1, 1);
					}
				}
			}
		}
		*stream() {
			switch (this.type) {
				case "directive-line":
					yield {
						type: "directive",
						offset: this.offset,
						source: this.source
					};
					return;
				case "byte-order-mark":
				case "space":
				case "comment":
				case "newline":
					yield this.sourceToken;
					return;
				case "doc-mode":
				case "doc-start": {
					const doc = {
						type: "document",
						offset: this.offset,
						start: []
					};
					if (this.type === "doc-start") doc.start.push(this.sourceToken);
					this.stack.push(doc);
					return;
				}
			}
			yield {
				type: "error",
				offset: this.offset,
				message: `Unexpected ${this.type} token in YAML stream`,
				source: this.source
			};
		}
		*document(doc) {
			if (doc.value) return yield* this.lineEnd(doc);
			switch (this.type) {
				case "doc-start":
					if (findNonEmptyIndex(doc.start) !== -1) {
						yield* this.pop();
						yield* this.step();
					} else doc.start.push(this.sourceToken);
					return;
				case "anchor":
				case "tag":
				case "space":
				case "comment":
				case "newline":
					doc.start.push(this.sourceToken);
					return;
			}
			const bv = this.startBlockValue(doc);
			if (bv) this.stack.push(bv);
			else yield {
				type: "error",
				offset: this.offset,
				message: `Unexpected ${this.type} token in YAML document`,
				source: this.source
			};
		}
		*scalar(scalar) {
			if (this.type === "map-value-ind") {
				const start = getFirstKeyStartProps(getPrevProps(this.peek(2)));
				let sep;
				if (scalar.end) {
					sep = scalar.end;
					sep.push(this.sourceToken);
					delete scalar.end;
				} else sep = [this.sourceToken];
				const map = {
					type: "block-map",
					offset: scalar.offset,
					indent: scalar.indent,
					items: [{
						start,
						key: scalar,
						sep
					}]
				};
				this.onKeyLine = true;
				this.stack[this.stack.length - 1] = map;
			} else yield* this.lineEnd(scalar);
		}
		*blockScalar(scalar) {
			switch (this.type) {
				case "space":
				case "comment":
				case "newline":
					scalar.props.push(this.sourceToken);
					return;
				case "scalar":
					scalar.source = this.source;
					this.atNewLine = true;
					this.indent = 0;
					if (this.onNewLine) {
						let nl = this.source.indexOf("\n") + 1;
						while (nl !== 0) {
							this.onNewLine(this.offset + nl);
							nl = this.source.indexOf("\n", nl) + 1;
						}
					}
					yield* this.pop();
					break;
				/* istanbul ignore next should not happen */
				default:
					yield* this.pop();
					yield* this.step();
			}
		}
		*blockMap(map) {
			const it = map.items[map.items.length - 1];
			switch (this.type) {
				case "newline":
					this.onKeyLine = false;
					if (it.value) {
						const end = "end" in it.value ? it.value.end : void 0;
						if ((Array.isArray(end) ? end[end.length - 1] : void 0)?.type === "comment") end?.push(this.sourceToken);
						else map.items.push({ start: [this.sourceToken] });
					} else if (it.sep) it.sep.push(this.sourceToken);
					else it.start.push(this.sourceToken);
					return;
				case "space":
				case "comment":
					if (it.value) map.items.push({ start: [this.sourceToken] });
					else if (it.sep) it.sep.push(this.sourceToken);
					else {
						if (this.atIndentedComment(it.start, map.indent)) {
							const end = map.items[map.items.length - 2]?.value?.end;
							if (Array.isArray(end)) {
								arrayPushArray(end, it.start);
								end.push(this.sourceToken);
								map.items.pop();
								return;
							}
						}
						it.start.push(this.sourceToken);
					}
					return;
			}
			if (this.indent >= map.indent) {
				const atMapIndent = !this.onKeyLine && this.indent === map.indent;
				const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
				let start = [];
				if (atNextItem && it.sep && !it.value) {
					const nl = [];
					for (let i = 0; i < it.sep.length; ++i) {
						const st = it.sep[i];
						switch (st.type) {
							case "newline":
								nl.push(i);
								break;
							case "space": break;
							case "comment":
								if (st.indent > map.indent) nl.length = 0;
								break;
							default: nl.length = 0;
						}
					}
					if (nl.length >= 2) start = it.sep.splice(nl[1]);
				}
				switch (this.type) {
					case "anchor":
					case "tag":
						if (atNextItem || it.value) {
							start.push(this.sourceToken);
							map.items.push({ start });
							this.onKeyLine = true;
						} else if (it.sep) it.sep.push(this.sourceToken);
						else it.start.push(this.sourceToken);
						return;
					case "explicit-key-ind":
						if (!it.sep && !it.explicitKey) {
							it.start.push(this.sourceToken);
							it.explicitKey = true;
						} else if (atNextItem || it.value) {
							start.push(this.sourceToken);
							map.items.push({
								start,
								explicitKey: true
							});
						} else this.stack.push({
							type: "block-map",
							offset: this.offset,
							indent: this.indent,
							items: [{
								start: [this.sourceToken],
								explicitKey: true
							}]
						});
						this.onKeyLine = true;
						return;
					case "map-value-ind":
						if (it.explicitKey) {
							if (!it.sep) {
								if (includesToken(it.start, "newline")) Object.assign(it, {
									key: null,
									sep: [this.sourceToken]
								});
								else {
									const start = getFirstKeyStartProps(it.start);
									this.stack.push({
										type: "block-map",
										offset: this.offset,
										indent: this.indent,
										items: [{
											start,
											key: null,
											sep: [this.sourceToken]
										}]
									});
								}
							} else if (it.value) map.items.push({
								start: [],
								key: null,
								sep: [this.sourceToken]
							});
							else if (includesToken(it.sep, "map-value-ind")) this.stack.push({
								type: "block-map",
								offset: this.offset,
								indent: this.indent,
								items: [{
									start,
									key: null,
									sep: [this.sourceToken]
								}]
							});
							else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
								const start = getFirstKeyStartProps(it.start);
								const key = it.key;
								const sep = it.sep;
								sep.push(this.sourceToken);
								delete it.key;
								delete it.sep;
								this.stack.push({
									type: "block-map",
									offset: this.offset,
									indent: this.indent,
									items: [{
										start,
										key,
										sep
									}]
								});
							} else if (start.length > 0) it.sep = it.sep.concat(start, this.sourceToken);
							else it.sep.push(this.sourceToken);
						} else if (!it.sep) Object.assign(it, {
							key: null,
							sep: [this.sourceToken]
						});
						else if (it.value || atNextItem) map.items.push({
							start,
							key: null,
							sep: [this.sourceToken]
						});
						else if (includesToken(it.sep, "map-value-ind")) this.stack.push({
							type: "block-map",
							offset: this.offset,
							indent: this.indent,
							items: [{
								start: [],
								key: null,
								sep: [this.sourceToken]
							}]
						});
						else it.sep.push(this.sourceToken);
						this.onKeyLine = true;
						return;
					case "alias":
					case "scalar":
					case "single-quoted-scalar":
					case "double-quoted-scalar": {
						const fs = this.flowScalar(this.type);
						if (atNextItem || it.value) {
							map.items.push({
								start,
								key: fs,
								sep: []
							});
							this.onKeyLine = true;
						} else if (it.sep) this.stack.push(fs);
						else {
							Object.assign(it, {
								key: fs,
								sep: []
							});
							this.onKeyLine = true;
						}
						return;
					}
					default: {
						const bv = this.startBlockValue(map);
						if (bv) {
							if (bv.type === "block-seq") {
								if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
									yield* this.pop({
										type: "error",
										offset: this.offset,
										message: "Unexpected block-seq-ind on same line with key",
										source: this.source
									});
									return;
								}
							} else if (atMapIndent) map.items.push({ start });
							this.stack.push(bv);
							return;
						}
					}
				}
			}
			yield* this.pop();
			yield* this.step();
		}
		*blockSequence(seq) {
			const it = seq.items[seq.items.length - 1];
			switch (this.type) {
				case "newline":
					if (it.value) {
						const end = "end" in it.value ? it.value.end : void 0;
						if ((Array.isArray(end) ? end[end.length - 1] : void 0)?.type === "comment") end?.push(this.sourceToken);
						else seq.items.push({ start: [this.sourceToken] });
					} else it.start.push(this.sourceToken);
					return;
				case "space":
				case "comment":
					if (it.value) seq.items.push({ start: [this.sourceToken] });
					else {
						if (this.atIndentedComment(it.start, seq.indent)) {
							const end = seq.items[seq.items.length - 2]?.value?.end;
							if (Array.isArray(end)) {
								arrayPushArray(end, it.start);
								end.push(this.sourceToken);
								seq.items.pop();
								return;
							}
						}
						it.start.push(this.sourceToken);
					}
					return;
				case "anchor":
				case "tag":
					if (it.value || this.indent <= seq.indent) break;
					it.start.push(this.sourceToken);
					return;
				case "seq-item-ind":
					if (this.indent !== seq.indent) break;
					if (it.value || includesToken(it.start, "seq-item-ind")) seq.items.push({ start: [this.sourceToken] });
					else it.start.push(this.sourceToken);
					return;
			}
			if (this.indent > seq.indent) {
				const bv = this.startBlockValue(seq);
				if (bv) {
					this.stack.push(bv);
					return;
				}
			}
			yield* this.pop();
			yield* this.step();
		}
		*flowCollection(fc) {
			const it = fc.items[fc.items.length - 1];
			if (this.type === "flow-error-end") {
				let top;
				do {
					yield* this.pop();
					top = this.peek(1);
				} while (top?.type === "flow-collection");
			} else if (fc.end.length === 0) {
				switch (this.type) {
					case "comma":
					case "explicit-key-ind":
						if (!it || it.sep) fc.items.push({ start: [this.sourceToken] });
						else it.start.push(this.sourceToken);
						return;
					case "map-value-ind":
						if (!it || it.value) fc.items.push({
							start: [],
							key: null,
							sep: [this.sourceToken]
						});
						else if (it.sep) it.sep.push(this.sourceToken);
						else Object.assign(it, {
							key: null,
							sep: [this.sourceToken]
						});
						return;
					case "space":
					case "comment":
					case "newline":
					case "anchor":
					case "tag":
						if (!it || it.value) fc.items.push({ start: [this.sourceToken] });
						else if (it.sep) it.sep.push(this.sourceToken);
						else it.start.push(this.sourceToken);
						return;
					case "alias":
					case "scalar":
					case "single-quoted-scalar":
					case "double-quoted-scalar": {
						const fs = this.flowScalar(this.type);
						if (!it || it.value) fc.items.push({
							start: [],
							key: fs,
							sep: []
						});
						else if (it.sep) this.stack.push(fs);
						else Object.assign(it, {
							key: fs,
							sep: []
						});
						return;
					}
					case "flow-map-end":
					case "flow-seq-end":
						fc.end.push(this.sourceToken);
						return;
				}
				const bv = this.startBlockValue(fc);
				/* istanbul ignore else should not happen */
				if (bv) this.stack.push(bv);
				else {
					yield* this.pop();
					yield* this.step();
				}
			} else {
				const parent = this.peek(2);
				if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
					yield* this.pop();
					yield* this.step();
				} else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
					const start = getFirstKeyStartProps(getPrevProps(parent));
					fixFlowSeqItems(fc);
					const sep = fc.end.splice(1, fc.end.length);
					sep.push(this.sourceToken);
					const map = {
						type: "block-map",
						offset: fc.offset,
						indent: fc.indent,
						items: [{
							start,
							key: fc,
							sep
						}]
					};
					this.onKeyLine = true;
					this.stack[this.stack.length - 1] = map;
				} else yield* this.lineEnd(fc);
			}
		}
		flowScalar(type) {
			if (this.onNewLine) {
				let nl = this.source.indexOf("\n") + 1;
				while (nl !== 0) {
					this.onNewLine(this.offset + nl);
					nl = this.source.indexOf("\n", nl) + 1;
				}
			}
			return {
				type,
				offset: this.offset,
				indent: this.indent,
				source: this.source
			};
		}
		startBlockValue(parent) {
			switch (this.type) {
				case "alias":
				case "scalar":
				case "single-quoted-scalar":
				case "double-quoted-scalar": return this.flowScalar(this.type);
				case "block-scalar-header": return {
					type: "block-scalar",
					offset: this.offset,
					indent: this.indent,
					props: [this.sourceToken],
					source: ""
				};
				case "flow-map-start":
				case "flow-seq-start": return {
					type: "flow-collection",
					offset: this.offset,
					indent: this.indent,
					start: this.sourceToken,
					items: [],
					end: []
				};
				case "seq-item-ind": return {
					type: "block-seq",
					offset: this.offset,
					indent: this.indent,
					items: [{ start: [this.sourceToken] }]
				};
				case "explicit-key-ind": {
					this.onKeyLine = true;
					const start = getFirstKeyStartProps(getPrevProps(parent));
					start.push(this.sourceToken);
					return {
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{
							start,
							explicitKey: true
						}]
					};
				}
				case "map-value-ind": {
					this.onKeyLine = true;
					const start = getFirstKeyStartProps(getPrevProps(parent));
					return {
						type: "block-map",
						offset: this.offset,
						indent: this.indent,
						items: [{
							start,
							key: null,
							sep: [this.sourceToken]
						}]
					};
				}
			}
			return null;
		}
		atIndentedComment(start, indent) {
			if (this.type !== "comment") return false;
			if (this.indent <= indent) return false;
			return start.every((st) => st.type === "newline" || st.type === "space");
		}
		*documentEnd(docEnd) {
			if (this.type !== "doc-mode") {
				if (docEnd.end) docEnd.end.push(this.sourceToken);
				else docEnd.end = [this.sourceToken];
				if (this.type === "newline") yield* this.pop();
			}
		}
		*lineEnd(token) {
			switch (this.type) {
				case "comma":
				case "doc-start":
				case "doc-end":
				case "flow-seq-end":
				case "flow-map-end":
				case "map-value-ind":
					yield* this.pop();
					yield* this.step();
					break;
				case "newline": this.onKeyLine = false;
				default:
					if (token.end) token.end.push(this.sourceToken);
					else token.end = [this.sourceToken];
					if (this.type === "newline") yield* this.pop();
			}
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/public-api.js
function parseOptions(options) {
	const prettyErrors = options.prettyErrors !== false;
	return {
		lineCounter: options.lineCounter || prettyErrors && new LineCounter() || null,
		prettyErrors
	};
}
/**
* Parse the input as a stream of YAML documents.
*
* Documents should be separated from each other by `...` or `---` marker lines.
*
* @returns If an empty `docs` array is returned, it will be of type
*   EmptyStream and contain additional stream information. In
*   TypeScript, you should use `'empty' in docs` as a type guard for it.
*/
function parseAllDocuments(source, options = {}) {
	const { lineCounter, prettyErrors } = parseOptions(options);
	const parser = new Parser$1(lineCounter?.addNewLine);
	const composer = new Composer(options);
	const docs = Array.from(composer.compose(parser.parse(source)));
	if (prettyErrors && lineCounter) for (const doc of docs) {
		doc.errors.forEach(prettifyError(source, lineCounter));
		doc.warnings.forEach(prettifyError(source, lineCounter));
	}
	if (docs.length > 0) return docs;
	return Object.assign([], { empty: true }, composer.streamInfo());
}
/** Parse an input string into a single YAML.Document */
function parseDocument(source, options = {}) {
	const { lineCounter, prettyErrors } = parseOptions(options);
	const parser = new Parser$1(lineCounter?.addNewLine);
	const composer = new Composer(options);
	let doc = null;
	for (const _doc of composer.compose(parser.parse(source), true, source.length)) if (!doc) doc = _doc;
	else if (doc.options.logLevel !== "silent") {
		doc.errors.push(new YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
		break;
	}
	if (prettyErrors && lineCounter) {
		doc.errors.forEach(prettifyError(source, lineCounter));
		doc.warnings.forEach(prettifyError(source, lineCounter));
	}
	return doc;
}
function parse$8(src, reviver, options) {
	let _reviver = void 0;
	if (typeof reviver === "function") _reviver = reviver;
	else if (options === void 0 && reviver && typeof reviver === "object") options = reviver;
	const doc = parseDocument(src, options);
	if (!doc) return null;
	doc.warnings.forEach((warning) => warn(doc.options.logLevel, warning));
	if (doc.errors.length > 0) {
		if (doc.options.logLevel !== "silent") throw doc.errors[0];
		else doc.errors = [];
	}
	return doc.toJS(Object.assign({ reviver: _reviver }, options));
}
function stringify$2(value, replacer, options) {
	let _replacer = null;
	if (typeof replacer === "function" || Array.isArray(replacer)) _replacer = replacer;
	else if (options === void 0 && replacer) options = replacer;
	if (typeof options === "string") options = options.length;
	if (typeof options === "number") {
		const indent = Math.round(options);
		options = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
	}
	if (value === void 0) {
		const { keepUndefined } = options ?? replacer ?? {};
		if (!keepUndefined) return void 0;
	}
	if (isDocument(value) && !_replacer) return value.toString(options);
	return new Document(value, _replacer, options).toString(options);
}
var init_public_api = __esmMin((() => {
	init_composer();
	init_Document();
	init_errors();
	init_log();
	init_identity();
	init_line_counter();
	init_parser();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/index.js
var dist_exports = /* @__PURE__ */ __exportAll({
	Alias: () => Alias,
	CST: () => cst_exports,
	Composer: () => Composer,
	Document: () => Document,
	Lexer: () => Lexer,
	LineCounter: () => LineCounter,
	Pair: () => Pair,
	Parser: () => Parser$1,
	Scalar: () => Scalar,
	Schema: () => Schema,
	YAMLError: () => YAMLError,
	YAMLMap: () => YAMLMap,
	YAMLParseError: () => YAMLParseError,
	YAMLSeq: () => YAMLSeq,
	YAMLWarning: () => YAMLWarning,
	isAlias: () => isAlias,
	isCollection: () => isCollection$1,
	isDocument: () => isDocument,
	isMap: () => isMap,
	isNode: () => isNode,
	isPair: () => isPair,
	isScalar: () => isScalar$1,
	isSeq: () => isSeq,
	parse: () => parse$8,
	parseAllDocuments: () => parseAllDocuments,
	parseDocument: () => parseDocument,
	stringify: () => stringify$2,
	visit: () => visit$1,
	visitAsync: () => visitAsync
});
var init_dist = __esmMin((() => {
	init_composer();
	init_Document();
	init_Schema();
	init_errors();
	init_Alias();
	init_identity();
	init_Pair();
	init_Scalar();
	init_YAMLMap();
	init_YAMLSeq();
	init_cst();
	init_lexer();
	init_line_counter();
	init_parser();
	init_public_api();
	init_visit();
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/index.js
var browser_exports = /* @__PURE__ */ __exportAll({
	Alias: () => Alias,
	CST: () => cst_exports,
	Composer: () => Composer,
	Document: () => Document,
	Lexer: () => Lexer,
	LineCounter: () => LineCounter,
	Pair: () => Pair,
	Parser: () => Parser$1,
	Scalar: () => Scalar,
	Schema: () => Schema,
	YAMLError: () => YAMLError,
	YAMLMap: () => YAMLMap,
	YAMLParseError: () => YAMLParseError,
	YAMLSeq: () => YAMLSeq,
	YAMLWarning: () => YAMLWarning,
	default: () => browser_default,
	isAlias: () => isAlias,
	isCollection: () => isCollection$1,
	isDocument: () => isDocument,
	isMap: () => isMap,
	isNode: () => isNode,
	isPair: () => isPair,
	isScalar: () => isScalar$1,
	isSeq: () => isSeq,
	parse: () => parse$8,
	parseAllDocuments: () => parseAllDocuments,
	parseDocument: () => parseDocument,
	stringify: () => stringify$2,
	visit: () => visit$1,
	visitAsync: () => visitAsync
});
var browser_default;
var init_browser = __esmMin((() => {
	init_dist();
	init_dist();
	browser_default = dist_exports;
}));
// ../../common/temp/node_modules/.pnpm/yaml@2.9.1/node_modules/yaml/browser/dist/util.js
var util_exports = /* @__PURE__ */ __exportAll({
	createNode: () => createNode,
	createPair: () => createPair,
	debug: () => debug$1,
	findPair: () => findPair,
	foldFlowLines: () => foldFlowLines,
	mapTag: () => map,
	seqTag: () => seq,
	stringTag: () => string,
	stringifyNumber: () => stringifyNumber,
	stringifyString: () => stringifyString,
	toJS: () => toJS,
	warn: () => warn
});
var init_util = __esmMin((() => {
	init_createNode();
	init_log();
	init_Pair();
	init_toJS();
	init_YAMLMap();
	init_map();
	init_seq();
	init_string();
	init_foldFlowLines();
	init_stringifyNumber();
	init_stringifyString();
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/bigint.js
var require_bigint = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.bigint = void 0;
	var util_1 = (init_util(), __toCommonJS(util_exports));
	/**
	* `!bigint` BigInt
	*
	* [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) values,
	* using their conventional `123n` representation.
	*/
	exports.bigint = {
		identify: (value) => {
			return typeof value === "bigint" || value instanceof BigInt;
		},
		tag: "!bigint",
		resolve(str) {
			if (str.endsWith("n")) str = str.substring(0, str.length - 1);
			return BigInt(str);
		},
		stringify(item, ctx, onComment, onChompKeep) {
			if (!exports.bigint.identify?.(item.value)) throw new TypeError(`${item.value} is not a bigint`);
			const value = item.value.toString() + "n";
			return (0, util_1.stringifyString)({ value }, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/class.js
var require_class = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.classTag = void 0;
	var util_1 = (init_util(), __toCommonJS(util_exports));
	var options = { defaultType: "BLOCK_LITERAL" };
	/**
	* `!class` A YAML representation of JavaScript classes
	*
	* Stringified as a block literal string, prefixed with the class name.
	*
	* When parsing, a no-op class with matching name and toString() is
	* returned. It is not possible to construct an actual JavaScript class by
	* evaluating YAML, and it is unsafe to attempt.
	*/
	exports.classTag = {
		identify(value) {
			const cls = value;
			try {
				return typeof value === "function" && Boolean(class extends cls {});
			} catch {
				return false;
			}
		},
		tag: "!class",
		resolve(str) {
			const f = class {};
			f.toString = () => str;
			const m = str.trim().match(/^class(?:\s+([^{ \s]*?)[{\s])/);
			Object.defineProperty(f, "name", {
				value: m?.[1],
				enumerable: false,
				configurable: true,
				writable: true
			});
			return f;
		},
		options,
		stringify(i, ctx, onComment, onChompKeep) {
			const { type: originalType, value: originalValue } = i;
			const value = originalValue.toString();
			const type = originalType || options.defaultType;
			return (0, util_1.stringifyString)({
				...i,
				type,
				value
			}, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/error.js
var require_error = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.error = void 0;
	var yaml_1 = (init_browser(), __toCommonJS(browser_exports));
	var tag = "!error";
	var customInspectSymbol = Symbol.for("nodejs.util.inspect.custom");
	var YAMLErrorObject = class extends yaml_1.YAMLMap {
		constructor() {
			super(...arguments);
			this.tag = tag;
		}
		toJSON(_, ctx) {
			ctx = {
				...ctx,
				mapAsMap: false
			};
			const { name, message, stack, ...rest } = super.toJSON(_, ctx);
			const Cls = name === "EvalError" ? EvalError : name === "RangeError" ? RangeError : name === "ReferenceError" ? ReferenceError : name === "SyntaxError" ? SyntaxError : name === "TypeError" ? TypeError : name === "URIError" ? URIError : Error;
			const er = new Cls(message);
			if (Cls.name !== name) Object.defineProperty(er, "name", {
				value: name,
				enumerable: false,
				configurable: true
			});
			er.stack = stack;
			return Object.assign(er, rest);
		}
		static from(schema, value, ctx) {
			const error = value;
			const { name, message, stack, cause } = error;
			const maybeCustom = error;
			let fields = typeof maybeCustom[customInspectSymbol] === "function" && maybeCustom[customInspectSymbol]();
			fields || (fields = typeof maybeCustom.toJSON === "function" && maybeCustom.toJSON());
			fields || (fields = { ...error });
			const withCause = cause === void 0 ? {} : { cause };
			delete fields.domain;
			delete fields.domainEmitter;
			delete fields.domainThrew;
			return super.from(schema, {
				name,
				message,
				stack,
				...withCause,
				...fields
			}, ctx);
		}
	};
	/**
	* `!error` Error object values
	*
	* An object collection of all enumerable properties on the Error object,
	* along with stack, message, and name (which are typically non-enumerable).
	*
	* If the Error has a `Symbol.for('util.inspect.custom')` or `toJSON` method,
	* then this will be called to get the object properties.
	*
	* When parsing, though the `stack` string is maintained, the internal call
	* site information will of course not be preserved faithfully.
	*/
	exports.error = {
		tag,
		collection: "map",
		nodeClass: YAMLErrorObject,
		identify: (er) => er instanceof Error
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/function.js
var require_function = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.functionTag = void 0;
	var util_1 = (init_util(), __toCommonJS(util_exports));
	var options = { defaultType: "BLOCK_LITERAL" };
	/**
	* `!function` A YAML representation of JavaScript functions
	*
	* Stringified as a block literal string, prefixed with the function name.
	*
	* When parsing, a no-op function with matching name and toString() is
	* returned. It is not possible to construct an actual JavaScript function by
	* evaluating YAML, and it is unsafe to attempt.
	*/
	exports.functionTag = {
		identify: (value) => typeof value === "function",
		tag: "!function",
		resolve(str) {
			const src = str.split("\n");
			const n = src.shift();
			const name = n ? JSON.parse(n) : void 0;
			const code = src.join("\n");
			const f = function() {};
			Object.defineProperty(f, "name", {
				value: name,
				enumerable: false,
				configurable: true
			});
			f.toString = () => code;
			return f;
		},
		options,
		stringify(i, ctx, onComment, onChompKeep) {
			const { type: originalType, value: originalValue } = i;
			const fn = originalValue;
			const value = JSON.stringify(fn.name) + "\n" + fn.toString();
			const type = originalType || options.defaultType;
			return (0, util_1.stringifyString)({
				...i,
				type,
				value
			}, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/null-object.js
var require_null_object = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.nullobject = void 0;
	var yaml_1 = (init_browser(), __toCommonJS(browser_exports));
	var tag = "!nullobject";
	var YAMLNullObject = class extends yaml_1.YAMLMap {
		constructor() {
			super(...arguments);
			this.tag = tag;
		}
		toJSON(_, ctx) {
			const obj = super.toJSON(_, {
				...ctx,
				mapAsMap: false
			});
			return Object.assign(Object.create(null), obj);
		}
	};
	/**
	* `!nullobject` An object with a `null` prototype
	*/
	exports.nullobject = {
		tag,
		collection: "map",
		nodeClass: YAMLNullObject,
		identify: (v) => !!(typeof v === "object" && v && !Object.getPrototypeOf(v))
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/regexp.js
var require_regexp = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.regexp = void 0;
	/**
	* `!re` RegExp
	*
	* [Regular Expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions) values,
	* using their default `/foo/flags` string representation.
	*/
	exports.regexp = {
		identify: (value) => value instanceof RegExp,
		tag: "!re",
		resolve(str) {
			const match = str.match(/^\/([\s\S]+)\/([dgimsuy]*)$/);
			if (!match) throw new Error("Invalid RegExp value");
			return new RegExp(match[1], match[2]);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/symbol.js
var require_symbol = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.symbol = exports.sharedSymbol = void 0;
	var util_1 = (init_util(), __toCommonJS(util_exports));
	exports.sharedSymbol = {
		identify: (value) => value?.constructor === Symbol && typeof Symbol.keyFor(value) === "string",
		tag: "!symbol/shared",
		resolve: (str) => Symbol.for(str),
		stringify(item, ctx, onComment, onChompKeep) {
			const key = Symbol.keyFor(item.value);
			if (key === void 0) throw new TypeError("Only shared symbols are supported");
			return (0, util_1.stringifyString)({ value: key }, ctx, onComment, onChompKeep);
		}
	};
	exports.symbol = {
		identify: (value) => value?.constructor === Symbol && Symbol.keyFor(value) === void 0,
		tag: "!symbol",
		resolve: (str) => Symbol(str),
		stringify(item, ctx, onComment, onChompKeep) {
			const sym = item.value;
			if (typeof sym !== "symbol") throw new TypeError(`${sym} is not a symbol`);
			const value = String(sym).replace(/^Symbol\(|\)$/g, "");
			return (0, util_1.stringifyString)({ value }, ctx, onComment, onChompKeep);
		}
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/yaml11.js
var require_yaml11 = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.timestamp = exports.set = exports.pairs = exports.omap = exports.binary = void 0;
	var tags = new (init_browser(), __toCommonJS(browser_exports)).Schema({ resolveKnownTags: true }).knownTags;
	exports.binary = tags["tag:yaml.org,2002:binary"], exports.omap = tags["tag:yaml.org,2002:omap"], exports.pairs = tags["tag:yaml.org,2002:pairs"], exports.set = tags["tag:yaml.org,2002:set"];
	exports.timestamp = {
		...tags["tag:yaml.org,2002:timestamp"],
		default: false
	};
}));
// ../../common/temp/node_modules/.pnpm/yaml-types@0.4.0_yaml@2.9.1/node_modules/yaml-types/dist/index.js
var require_dist = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	exports.timestamp = exports.set = exports.pairs = exports.omap = exports.binary = exports.symbol = exports.sharedSymbol = exports.regexp = exports.nullobject = exports.functionTag = exports.error = exports.classTag = exports.bigint = void 0;
	var bigint_js_1 = require_bigint();
	Object.defineProperty(exports, "bigint", {
		enumerable: true,
		get: function() {
			return bigint_js_1.bigint;
		}
	});
	var class_js_1 = require_class();
	Object.defineProperty(exports, "classTag", {
		enumerable: true,
		get: function() {
			return class_js_1.classTag;
		}
	});
	var error_js_1 = require_error();
	Object.defineProperty(exports, "error", {
		enumerable: true,
		get: function() {
			return error_js_1.error;
		}
	});
	var function_js_1 = require_function();
	Object.defineProperty(exports, "functionTag", {
		enumerable: true,
		get: function() {
			return function_js_1.functionTag;
		}
	});
	var null_object_js_1 = require_null_object();
	Object.defineProperty(exports, "nullobject", {
		enumerable: true,
		get: function() {
			return null_object_js_1.nullobject;
		}
	});
	var regexp_js_1 = require_regexp();
	Object.defineProperty(exports, "regexp", {
		enumerable: true,
		get: function() {
			return regexp_js_1.regexp;
		}
	});
	var symbol_js_1 = require_symbol();
	Object.defineProperty(exports, "sharedSymbol", {
		enumerable: true,
		get: function() {
			return symbol_js_1.sharedSymbol;
		}
	});
	Object.defineProperty(exports, "symbol", {
		enumerable: true,
		get: function() {
			return symbol_js_1.symbol;
		}
	});
	var yaml11_js_1 = require_yaml11();
	Object.defineProperty(exports, "binary", {
		enumerable: true,
		get: function() {
			return yaml11_js_1.binary;
		}
	});
	Object.defineProperty(exports, "omap", {
		enumerable: true,
		get: function() {
			return yaml11_js_1.omap;
		}
	});
	Object.defineProperty(exports, "pairs", {
		enumerable: true,
		get: function() {
			return yaml11_js_1.pairs;
		}
	});
	Object.defineProperty(exports, "set", {
		enumerable: true,
		get: function() {
			return yaml11_js_1.set;
		}
	});
	Object.defineProperty(exports, "timestamp", {
		enumerable: true,
		get: function() {
			return yaml11_js_1.timestamp;
		}
	});
}));
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/types/date.js
var date;
function init_date() {
	return (init_date = __esmMin((() => {
		date = {
			tag: "!date",
			/* c8 ignore start */
			identify() {
				return false;
			},
			/* c8 ignore stop */
			resolve(src) {
				const d = new Date(src);
				const t = d.getTime();
				if (t !== t) throw new Error(`Invalid date string: ${src}`);
				return d;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/types/timestamp.js
var schema, timestamp;
function init_timestamp$1() {
	return (init_timestamp$1 = __esmMin((() => {
		init_browser();
		schema = new Schema({ resolveKnownTags: true });
		timestamp = schema.knownTags["tag:yaml.org,2002:timestamp"];
		timestamp.default = false;
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/types/index.js
var import_dist, t$1, customTags;
function init_types() {
	return (init_types = __esmMin((() => {
		import_dist = require_dist();
		init_date();
		init_timestamp$1();
		t$1 = [
			import_dist.regexp,
			import_dist.sharedSymbol,
			import_dist.symbol,
			import_dist.bigint,
			import_dist.nullobject,
			import_dist.error,
			import_dist.classTag,
			import_dist.functionTag,
			timestamp,
			date,
			"omap",
			"set",
			"binary"
		];
		customTags = (tags) => [...new Set(t$1.concat(tags))];
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/parse.js
var parse$7;
function init_parse() {
	return (init_parse = __esmMin((() => {
		init_browser();
		init_types();
		parse$7 = (str) => browser_default.parse(str, {
			customTags,
			prettyErrors: true
		});
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/stringify.js
var stringify$1;
function init_stringify$1() {
	return (init_stringify$1 = __esmMin((() => {
		init_browser();
		init_types();
		stringify$1 = (obj) => browser_default.stringify(obj, {
			customTags,
			prettyErrors: true
		});
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-yaml@4.4.2/node_modules/tap-yaml/dist/esm/index.js
var esm_default;
function init_esm$1() {
	return (init_esm$1 = __esmMin((() => {
		init_parse();
		init_stringify$1();
		esm_default = {
			parse: parse$7,
			stringify: stringify$1
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/final-plan.js
var FinalPlan;
function init_final_plan() {
	return (init_final_plan = __esmMin((() => {
		FinalPlan = class {
			start = null;
			end = null;
			skipAll;
			skipReason;
			comment;
			constructor(skipAll, self) {
				if (self.planStart >= 0) this.start = self.planStart;
				if (self.planEnd >= 0) this.end = self.planEnd;
				this.skipAll = skipAll;
				this.skipReason = skipAll ? self.planComment : "";
				this.comment = self.planComment || "";
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/final-results.js
var FinalResults;
function init_final_results() {
	return (init_final_results = __esmMin((() => {
		init_final_plan();
		FinalResults = class {
			ok;
			count;
			pass;
			fail;
			bailout;
			todo;
			skip;
			failures;
			time;
			passes;
			plan;
			skips;
			todos;
			constructor(skipAll, parser) {
				this.ok = parser.ok;
				this.count = parser.count;
				this.pass = parser.pass;
				this.fail = parser.fail || 0;
				this.bailout = parser.bailedOut || false;
				this.todo = parser.todo || 0;
				this.skip = skipAll ? parser.count : parser.skip || 0;
				this.plan = new FinalPlan(skipAll, parser);
				this.failures = parser.failures;
				this.passes = parser.passes || void 0;
				this.time = parser.time;
				this.skips = parser.skips;
				this.todos = parser.todos;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/line-type.js
var lineTypes, lineType;
function init_line_type() {
	return (init_line_type = __esmMin((() => {
		lineTypes = {
			testPoint: /^(not )?ok(?: ([0-9]+))?(?:(?: -)?( .*?))?(\{?)\n$/,
			pragma: /^pragma ([+-])([a-zA-Z0-9_-]+)\n$/,
			bailout: /^bail out!(.*)\n$/i,
			version: /^TAP version ([0-9]+)\n$/i,
			childVersion: /^(    )+TAP version ([0-9]+)\n$/i,
			plan: /^([0-9]+)\.\.([0-9]+)(?:\s+(?:#\s*(.*)))?\n$/,
			subtest: /^# Subtest(?:: (.*))?\n$/,
			subtestIndent: /^    # Subtest(?:: (.*))?\n$/,
			comment: /^\s*#.*\n$/
		};
		lineType = (line) => {
			for (const [t, pattern] of Object.entries(lineTypes)) {
				const match = line.match(pattern);
				if (match) return [t, match];
			}
			return null;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/brace-patterns.js
var OPEN_BRACE_EOL, SPACE_OPEN_BRACE_EOL;
function init_brace_patterns() {
	return (init_brace_patterns = __esmMin((() => {
		OPEN_BRACE_EOL = /\{\s*$/;
		SPACE_OPEN_BRACE_EOL = / \{$/;
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/parse-directive.js
var parseDirective;
function init_parse_directive() {
	return (init_parse_directive = __esmMin((() => {
		init_brace_patterns();
		parseDirective = (line) => {
			if (!line.trim()) return false;
			line = line.replace(OPEN_BRACE_EOL, "").trim().replace(/^duration_ms ([0-9.]+)$/, "time=$1ms");
			const time = line.match(/^time=((?:[1-9][0-9]*|0)(?:\.[0-9]+)?)(ms|s)$/i);
			const t = time?.[1];
			const s = time?.[2];
			if (typeof t === "string") {
				let n = +t;
				if (s === "s") {
					n *= 1e6;
					n = Math.round(n);
					n /= 1e3;
				}
				return ["time", n];
			}
			const ts = line.match(/^(todo|skip)(?:\S*)\b(.*)$/i);
			const type = ts?.[1]?.toLowerCase();
			const msg = ts?.[2]?.trim();
			if (!type) return false;
			return [type, msg || true];
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/plan.js
var Plan;
function init_plan() {
	return (init_plan = __esmMin((() => {
		Plan = class {
			start;
			end;
			comment;
			constructor(start, end, comment = "") {
				this.start = start;
				this.end = end;
				this.comment = comment;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/result.js
var Result;
function init_result() {
	return (init_result = __esmMin((() => {
		init_brace_patterns();
		init_parse_directive();
		Result = class {
			ok;
			name = "";
			id = 0;
			buffered = false;
			tapError = null;
			skip = false;
			todo = false;
			previous = null;
			plan = null;
			diag = null;
			time = null;
			fullname = "";
			closingTestPoint = false;
			constructor(parsed, parser) {
				const ok = !parsed[1];
				const id = +(parsed[2] || 0);
				let buffered = parsed[4];
				this.ok = ok;
				if (parsed[2]) this.id = id;
				let rest = parsed[3] || "";
				let name;
				rest = rest.replace(/(\\\\)/g, "\n");
				const [h, ...r] = rest.split(/(?<=\s|^)(?<!\\)#/g);
				name = (h || "").replace(/\\#/g, "#").replace(/\n/g, "\\");
				rest = r.join("#").replace(/\\#/g, "#").replace(/\n/g, "\\");
				const dir = parseDirective(rest.trim());
				if (!dir) name += (rest ? "#" + rest : "") + buffered;
				else {
					const dirKey = dir[0];
					const dirValue = dir[1];
					if (dirKey === "todo" || dirKey === "skip") this[dirKey] = dirValue;
					else if (dirKey === "time") this.time = parseFloat(dirValue);
				}
				if (OPEN_BRACE_EOL.test(name)) {
					name = name.replace(OPEN_BRACE_EOL, "");
					buffered = "{";
				}
				if (buffered === "{") this.buffered = true;
				if (name) this.name = name.trim();
				const n = [];
				if (parser.fullname) n.push(parser.fullname);
				if (this.name) n.push(this.name);
				this.fullname = n.join(" > ").trim();
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/events-to-array@2.0.3/node_modules/events-to-array/index.js
var require_events_to_array = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { EventEmitter } = require_events();
	module.exports = eventsToArray;
	function eventsToArray(ee, ignore = [], map = (x) => x) {
		const array = [];
		const orig = ee.emit;
		ee.emit = function(...args) {
			if (!ignore.includes(args[0])) {
				args = args.map((arg, i, arr) => {
					if (arg instanceof EventEmitter) return eventsToArray(arg, ignore, map);
					return map(arg, i, arr);
				});
				array.push(args);
			}
			return orig.apply(this, args);
		};
		return array;
	}
}));
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/escape.js
var esc$2, unesc;
function init_escape() {
	return (init_escape = __esmMin((() => {
		esc$2 = (str) => str.replace(/\\/g, "\\\\").replace(/#/g, "\\#").trim();
		unesc = (str) => str.replace(/(\\\\)/g, "\0").replace(/\\#/g, "#").replace(/\u0000/g, "\\").trim();
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/statics.js
var import_events_to_array, getId, parse$6, stringify;
function init_statics() {
	return (init_statics = __esmMin((() => {
		import_events_to_array = /* @__PURE__ */ __toESM(require_events_to_array(), 1);
		init_esm$2();
		init_escape();
		init_esm$1();
		init_brace_patterns();
		getId = () => {
			const id = () => id.current++;
			id.current = 1;
			return id;
		};
		parse$6 = (str, options) => {
			const { flat = false } = options;
			const ignore = [
				"line",
				"pass",
				"fail",
				"todo",
				"skip",
				"result"
			];
			if (flat) ignore.push("assert", "child", "plan", "complete");
			const parser = new Parser(options);
			const events = (0, import_events_to_array.default)(parser, ignore);
			if (flat) {
				const id = getId();
				parser.on("result", (res) => {
					res.name = res.fullname;
					res.id = id();
					events.push(["assert", res]);
				});
				parser.on("complete", (res) => {
					if (!res.bailout) events.push(["plan", {
						end: id.current - 1,
						start: 1
					}]);
					events.push(["complete", res]);
				});
			}
			parser.end(str);
			return events;
		};
		stringify = (msg, { flat = false, indent = "", id = getId() }) => {
			const ind = flat ? "" : indent;
			return ind + msg.map((item) => {
				switch (item[0]) {
					case "child":
						const comment = item[1][0];
						const child = item[1].slice(1);
						return Parser.stringify([comment], {
							flat,
							indent: "",
							id
						}) + Parser.stringify(child, {
							flat,
							indent: "    ",
							id
						});
					case "version": return "TAP version " + item[1] + "\n";
					case "plan":
						if (flat) {
							if (indent !== "") return "";
							item[1].start = 1;
							item[1].end = id.current - 1;
						}
						return item[1].start + ".." + item[1].end + (item[1].comment ? " # " + esc$2(item[1].comment) : "") + "\n";
					case "pragma": return "pragma " + (item[2] ? "+" : "-") + item[1] + "\n";
					case "bailout": return "Bail out!" + (item[1] ? " " + esc$2(item[1]) : "") + "\n";
					case "assert":
						const res = item[1];
						if (flat) {
							res.id = id();
							res.name = res.fullname;
						}
						return (res.ok ? "" : "not ") + "ok" + (res.id ? " " + res.id : "") + (res.name ? " - " + esc$2(res.name).replace(SPACE_OPEN_BRACE_EOL, "") : "") + (res.skip ? " # SKIP" + (res.skip === true ? "" : " " + esc$2(res.skip)) : "") + (res.todo ? " # TODO" + (res.todo === true ? "" : " " + esc$2(res.todo)) : "") + (res.time ? " # time=" + res.time + "ms" : "") + "\n" + (res.diag ? "  ---\n  " + esm_default.stringify(res.diag).split("\n").join("\n  ").trim() + "\n  ...\n" : "");
					case "extra":
					case "comment": return item[1];
				}
			}).join("").split("\n").join("\n" + ind).trim() + "\n";
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap-parser@18.3.4/node_modules/tap-parser/dist/esm/index.js
var import_events$1, Parser;
function init_esm$2() {
	return (init_esm$2 = __esmMin((() => {
		import_events$1 = require_events();
		init_esm$1();
		init_final_results();
		init_line_type();
		init_parse_directive();
		init_plan();
		init_result();
		init_statics();
		init_escape();
		Parser = class Parser extends import_events$1.EventEmitter {
			#child = null;
			#current = null;
			#extraQueue = [];
			#maybeChild = null;
			#postPlan = false;
			#previousChild = null;
			#yamlish = "";
			#yind = "";
			#sawVersion = false;
			aborted = false;
			bail = false;
			bailedOut = false;
			#bailingOut = false;
			braceLevel = 0;
			buffer = "";
			buffered;
			#closingTestPoint = null;
			comments = [];
			count = 0;
			fail = 0;
			failures = [];
			skips = [];
			todos = [];
			level;
			name;
			ok = true;
			omitVersion;
			parent = null;
			pass = 0;
			passes;
			planComment = "";
			planEnd = -1;
			planStart = -1;
			pointsSeen = /* @__PURE__ */ new Map();
			pragmas;
			preserveWhitespace;
			results = null;
			root;
			skip = 0;
			strict;
			syntheticBailout = false;
			syntheticPlan = false;
			time = null;
			todo = 0;
			get closingTestPoint() {
				return this.#closingTestPoint;
			}
			set closingTestPoint(res) {
				this.#closingTestPoint = res;
				if (res) res.closingTestPoint = true;
			}
			/* c8 ignore start */
			get readable() {
				return false;
			}
			get writable() {
				return true;
			}
			constructor(options, onComplete) {
				if (typeof options === "function") {
					onComplete = options;
					options = {};
				}
				options = options || {};
				super();
				if (onComplete) this.on("complete", onComplete);
				this.name = options.name || "";
				this.parent = options.parent || null;
				this.closingTestPoint = this.parent && options.closingTestPoint || null;
				this.root = options.parent ? options.parent.root : this;
				this.passes = options.passes ? [] : null;
				this.level = options.level || 0;
				this.bail = !!options.bail;
				this.omitVersion = !!options.omitVersion;
				this.buffered = !!options.buffered;
				this.preserveWhitespace = options.preserveWhitespace || false;
				this.strict = !!options.strict;
				this.pragmas = { strict: this.strict };
			}
			get fullname() {
				const n = [];
				const pn = (this.parent?.fullname ?? "").trim();
				const mn = (this.name || "").trim();
				if (pn) n.push(pn);
				if (mn) n.push(mn);
				return n.join(" > ");
			}
			tapError(error, line) {
				if (line) this.emit("line", line);
				this.ok = false;
				this.fail++;
				if (typeof error === "string") error = { tapError: error };
				this.failures.push(error);
			}
			parseTestPoint(testPoint, line) {
				if (!this.#child) this.emitResult();
				if (this.bailedOut) return;
				const resId = testPoint[2];
				const res = new Result(testPoint, this);
				if (resId && this.planStart !== -1) {
					const lessThanStart = res.id < this.planStart;
					const greaterThanEnd = res.id > this.planEnd;
					if (lessThanStart || greaterThanEnd) {
						if (lessThanStart) res.tapError = "id less than plan start";
						else res.tapError = "id greater than plan end";
						res.plan = new Plan(this.planStart, this.planEnd);
						this.tapError(res, line);
					}
				}
				if (resId && this.pointsSeen.has(res.id)) {
					res.tapError = "test point id " + resId + " appears multiple times";
					/* c8 ignore start */
					res.previous = this.pointsSeen.get(res.id) || null;
					/* c8 ignore stop */
					this.tapError(res, line);
				} else if (resId) this.pointsSeen.set(res.id, res);
				if (this.#child) {
					if (!this.#child.closingTestPoint) this.#child.closingTestPoint = res;
					this.emitResult();
					if (this.bailedOut) return;
				}
				this.emit("line", line);
				if (!res.skip && !res.todo) this.ok = this.ok && res.ok;
				this.#current = res;
			}
			nonTap(data, didLine = false) {
				if (this.#bailingOut && /^( {4})*\}\n$/.test(data)) return;
				if (this.strict) {
					const err = {
						tapError: "Non-TAP data encountered in strict mode",
						data
					};
					this.tapError(err, data);
					if (this.parent) this.parent.tapError(err, data);
				}
				if (!didLine) data.split("\n").slice(0, -1).forEach((line) => {
					line += "\n";
					if (this.#current || this.#extraQueue.length) this.#extraQueue.push(["line", line]);
					else this.emit("line", line);
				});
				this.emitExtra(data);
			}
			emitExtra(data, fromChild = false) {
				if (this.parent) this.parent.emitExtra(data.replace(/\n$/, "").replace(/^/gm, "    ") + "\n", true);
				else if (!fromChild && (this.#current || this.#extraQueue.length)) this.#extraQueue.push(["extra", data]);
				else this.emit("extra", data);
			}
			plan(start, end, comment, line) {
				if (this.planStart !== -1) {
					this.nonTap(line);
					return;
				}
				if (this.#child || this.#yind) {
					this.nonTap(line);
					return;
				}
				this.emitResult();
				if (this.bailedOut) return;
				if (end < start && end !== 0 && start !== 1) {
					if (this.strict) this.tapError({
						tapError: "plan end cannot be less than plan start",
						plan: {
							start,
							end
						}
					}, line);
					else this.nonTap(line);
					return;
				}
				this.planStart = start;
				this.planEnd = end;
				const p = new Plan(start, end, comment);
				if (p.comment) this.planComment = p.comment = comment;
				if (this.count !== 0 || this.planEnd === 0) {
					const seen = /* @__PURE__ */ new Set();
					for (const [id, res] of this.pointsSeen.entries()) {
						const tapError = id < start ? "id less than plan start" : id > end ? "id greater than plan end" : null;
						if (tapError) {
							seen.add(tapError);
							res.tapError = tapError;
							res.plan = new Plan(start, end);
							this.tapError(res, line);
						}
					}
					this.#postPlan = true;
				}
				this.emit("line", line);
				this.emit("plan", p);
			}
			resetYamlish() {
				this.#yind = "";
				this.#yamlish = "";
			}
			yamlGarbage() {
				const yamlGarbage = this.#yind + "---\n" + this.#yamlish;
				this.emitResult();
				if (this.bailedOut) return;
				this.nonTap(yamlGarbage, true);
			}
			yamlishLine(line) {
				if (line === this.#yind + "...\n") this.processYamlish();
				else this.#yamlish += line;
			}
			processYamlish() {
				/* c8 ignore start */
				if (!this.#current) throw new Error("called processYamlish without a current test point");
				/* c8 ignore stop */
				const yamlish = this.#yamlish;
				this.resetYamlish();
				let diags;
				try {
					diags = esm_default.parse(yamlish);
					if (!diags) return;
				} catch (er) {
					this.nonTap(this.#yind + "---\n" + yamlish + this.#yind + "...\n", true);
					return;
				}
				if (typeof diags.duration_ms === "number" && this.#current.time === null) {
					this.#current.time = diags.duration_ms;
					delete diags.duration_ms;
				}
				this.#current.diag = diags;
			}
			write(chunk, encoding, cb) {
				if (this.aborted) return false;
				if (typeof encoding === "string" && encoding !== "utf8" && typeof chunk === "string") chunk = Buffer.from(chunk, encoding);
				if (Buffer.isBuffer(chunk)) chunk = chunk.toString("utf8");
				if (typeof encoding === "function") {
					cb = encoding;
					encoding = void 0;
				}
				this.buffer += chunk;
				do {
					const match = this.buffer.match(/^.*\r?\n/);
					if (!match) break;
					this.buffer = this.buffer.substring(match[0].length);
					this.parse(match[0]);
				} while (this.buffer.length);
				if (cb) process.nextTick(cb);
				return true;
			}
			end(chunk, encoding, cb) {
				if (chunk && typeof chunk !== "function") {
					if (typeof encoding === "function") {
						cb = encoding;
						this.write(chunk);
					} else this.write(chunk, encoding);
				}
				if (this.buffer) this.write("\n");
				if (this.#yamlish) this.yamlGarbage();
				this.emitResult();
				if (this.syntheticBailout && this.level === 0) {
					this.syntheticBailout = false;
					const reason = this.bailedOut === true ? "" : " " + this.bailedOut;
					this.emit("line", "Bail out!" + reason + "\n");
				}
				let skipAll = false;
				if (this.planEnd === 0 && this.planStart === 1) {
					skipAll = true;
					if (this.count === 0) this.ok = true;
					else this.tapError("Plan of 1..0, but test points encountered", "");
				} else if (!this.bailedOut && this.planStart === -1) {
					if (this.count === 0 && !this.syntheticPlan) {
						this.syntheticPlan = true;
						if (this.buffered) {
							this.planStart = 1;
							this.planEnd = 0;
						} else {
							if (!this.#sawVersion) this.version(14, "TAP version 14\n");
							this.plan(1, 0, "no tests found", "1..0 # no tests found\n");
						}
						skipAll = true;
					} else this.tapError("no plan", "");
				} else if (this.ok && this.count !== this.planEnd - this.planStart + 1) this.tapError("incorrect number of tests", "");
				this.emitComplete(skipAll);
				if (cb) process.nextTick(cb);
				return this;
			}
			emitComplete(skipAll) {
				if (!this.results) {
					const res = this.results = new FinalResults(!!skipAll, this);
					if (!res.bailout) {
						if (res.plan.end !== res.count) this.emitComment("test count(" + res.count + ") != plan(" + res.plan.end + ")", false, true);
					}
					this.emit("complete", this.results);
					this.emit("finish");
					this.emit("close");
				}
			}
			version(version, line) {
				if (version >= 13 && this.planStart === -1 && this.count === 0 && !this.#current) {
					this.#sawVersion = true;
					this.emit("line", line);
					this.emit("version", version);
				} else this.nonTap(line);
			}
			pragma(key, value, line) {
				if (this.#child) {
					this.nonTap(line);
					return;
				}
				this.emitResult();
				if (this.bailedOut) return;
				if (key === "strict") this.strict = value;
				this.pragmas[key] = value;
				this.emit("line", line);
				this.emit("pragma", key, value);
			}
			bailout(reason, synthetic = false) {
				this.syntheticBailout = synthetic;
				if (this.#bailingOut) return;
				this.#bailingOut = reason || true;
				if (!synthetic) this.emitResult();
				else this.#current = null;
				this.bailedOut = this.#bailingOut;
				this.ok = false;
				if (!synthetic) {
					let line = "Bail out!";
					if (reason) line += " " + reason;
					this.emit("line", line + "\n");
				}
				this.emit("bailout", reason);
				if (this.parent) {
					this.end();
					this.parent.bailout(reason, true);
				}
			}
			clearExtraQueue() {
				for (const [ev, data] of this.#extraQueue) this.emit(ev, data);
				this.#extraQueue.length = 0;
			}
			endChild() {
				if (this.#child && (!this.#bailingOut || this.#child.count)) {
					this.#child.time = this.#child.closingTestPoint?.time || null;
					this.#previousChild = this.#child;
					this.#child.end();
					this.#child = null;
				}
			}
			emitResult() {
				if (this.bailedOut) return;
				this.endChild();
				this.resetYamlish();
				if (!this.#current) return this.clearExtraQueue();
				const res = this.#current;
				this.#current = null;
				this.count++;
				const { skip, todo } = res;
				if (skip) this.skips.push({
					...res,
					skip
				});
				if (todo) this.todos.push({
					...res,
					todo
				});
				if (res.ok) {
					this.pass++;
					if (!skip && !todo && this.passes) this.passes.push(res);
				} else {
					this.fail++;
					if (!res.todo && !res.skip) {
						this.ok = false;
						this.failures.push(res);
					}
				}
				if (res.skip) this.skip++;
				if (res.todo) this.todo++;
				this.emitAssert(res);
				if (this.bail && !res.ok && !res.todo && !res.skip && !this.#bailingOut) {
					this.#maybeChild = null;
					const ind = new Array(this.level + 1).join("    ");
					let p;
					for (p = this; p.parent; p = p.parent);
					const bailName = res.name ? " " + res.name : "";
					p.parse(ind + "Bail out!" + bailName + "\n");
				}
				this.clearExtraQueue();
			}
			startChild(line) {
				const maybeBuffered = this.#current && this.#current.buffered;
				const unindentStream = !maybeBuffered && this.#maybeChild;
				const indentStream = !maybeBuffered && !unindentStream && lineTypes.subtestIndent.test(line);
				if (!maybeBuffered) this.emitResult();
				if (this.bailedOut) return;
				this.#child = new Parser({
					bail: this.bail,
					parent: this,
					level: this.level + 1,
					buffered: maybeBuffered || void 0,
					closingTestPoint: maybeBuffered && this.#current || void 0,
					preserveWhitespace: this.preserveWhitespace,
					omitVersion: true,
					strict: this.strict
				});
				this.#child.on("complete", (results) => {
					if (!results.ok) this.ok = false;
				});
				this.#child.on("line", (l) => {
					if (l.trim() || this.preserveWhitespace) l = "    " + l;
					this.emit("line", l);
				});
				line = line.substring(4);
				let subtestComment;
				if (indentStream) {
					subtestComment = line;
					line = "";
				} else if (maybeBuffered && this.#current) subtestComment = "# Subtest: " + this.#current.name + "\n";
				else subtestComment = this.#maybeChild || "# Subtest\n";
				this.#maybeChild = null;
				this.#child.name = subtestComment.substring(11).trim();
				if (!this.#child.buffered) this.emit("line", subtestComment);
				this.emit("child", this.#child);
				this.#child.emitComment(subtestComment, true);
				if (line) this.#child.parse(line);
			}
			destroy(er) {
				this.abort("destroyed", er);
			}
			abort(message = "", extra) {
				if (this.#child) {
					const b = this.#child.buffered;
					this.#child.abort(message, extra);
					extra = null;
					if (b) this.write("\n}\n");
				}
				let dump = "";
				if (extra && Object.keys(extra).length) try {
					dump = esm_default.stringify(extra).trimEnd();
				} catch (er) {}
				const y = dump ? "  ---\n  " + dump.split("\n").join("\n  ") + "\n  ...\n" : "\n";
				const n = (this.count || 0) + 1 + (this.#current ? 1 : 0);
				if (this.planEnd !== -1 && this.planEnd < n && this.parent) {
					this.aborted = true;
					return;
				}
				message = message.replace(/[\n\r\s\t]/g, " ");
				let point = "\nnot ok " + n + " - " + message + "\n" + y;
				if (this.planEnd === -1) point += "1.." + n + "\n";
				if (!this.#sawVersion) this.write("TAP version 14\n");
				this.write(point);
				this.aborted = true;
				this.end();
			}
			emitAssert(res) {
				this.emit("assert", res);
				const c = this.#child || this.#previousChild;
				if (c) {
					this.#previousChild = null;
					if (res.name === c.name && c.results && res.ok === c.results.ok && c.results.count && !res.todo && !res.skip) return;
				}
				this.root.emit("result", res);
				if (res.skip) this.root.emit("skip", res);
				else if (res.todo) this.root.emit("todo", res);
				else if (!res.ok) this.root.emit("fail", res);
				else this.root.emit("pass", res);
			}
			emitComment(line, skipLine = false, noDuplicate = false) {
				if (line.trim().charAt(0) !== "#") line = "# " + line;
				if (line.slice(-1) !== "\n") line += "\n";
				/* c8 ignore start */
				if (noDuplicate && this.comments.indexOf(line) !== -1) return;
				/* c8 ignore stop */
				this.comments.push(line);
				const dir = parseDirective(line.replace(/^\s*#\s*/, "").trim());
				if (dir && dir[0] === "time" && typeof dir[1] === "number") this.time = dir[1];
				if (this.#current || this.#extraQueue.length) {
					this.#extraQueue.push(["line", line]);
					this.#extraQueue.push(["comment", line]);
				} else {
					if (!skipLine) this.emit("line", line);
					this.emit("comment", line);
				}
			}
			parse(line) {
				line = line.replace(/\r\n$/, "\n");
				if (line === "\n") {
					if (this.#child) line = "    " + line;
					else if (this.#yind) line = this.#yind + line;
				}
				if (this.#bailingOut) {
					if (!/^\s*}\n$/.test(line)) return;
					else if (!this.braceLevel || line.length < this.braceLevel) this.braceLevel = line.length;
					else return;
				}
				if (this.omitVersion && lineTypes.version.test(line) && !this.#yind) return;
				const indent = line.match(/^[ \t]*/);
				if (indent && indent[0]) {
					this.parseIndent(line, indent[0]);
					return;
				}
				if (this.#child && this.#child.buffered && line === "}\n") {
					this.endChild();
					this.emit("line", line);
					this.emitResult();
					return;
				}
				const validLine = this.preserveWhitespace || line.trim() || this.#yind;
				if (line === "\n") return validLine && this.emit("line", line);
				if (this.#current && line === "{\n" && this.#current.diag && !this.#current.buffered && !this.#child) {
					this.emit("line", line);
					this.#current.buffered = true;
					return;
				}
				const type = lineType(line);
				if (!type) {
					this.nonTap(line);
					return;
				}
				if (type[0] === "comment") {
					this.emitComment(line);
					return;
				}
				if (this.#yind) this.yamlGarbage();
				if (this.#maybeChild) {
					this.emitComment(this.#maybeChild);
					this.#maybeChild = null;
				}
				if (this.#postPlan) {
					this.nonTap(line);
					return;
				}
				if (type[0] === "bailout") {
					const msg = type[1]?.[1] || "";
					this.bailout(unesc(msg), false);
					return;
				}
				if (type[0] === "pragma") {
					const [_, posNeg, key] = type[1];
					this.pragma(String(key), posNeg === "+", line);
					return;
				}
				if (type[0] === "version") {
					const version = type[1];
					this.version(parseInt(String(version[1]), 10), line);
					return;
				}
				if (type[0] === "plan") {
					const plan = type[1];
					this.plan(+String(plan[1]), +String(plan[2]), unesc(plan[3] || "").trim(), line);
					return;
				}
				if (type[0] === "testPoint") {
					this.parseTestPoint(type[1], line);
					return;
				}
				if (type[0] === "subtest") this.#maybeChild = line;
				else throw new Error("Unhandled case: " + type[0]);
				/* c8 ignore stop */
			}
			parseIndent(line, indent) {
				if (this.#child && line.substring(0, 4) === "    ") {
					line = line.substring(4);
					this.#child.write(line);
					return;
				}
				if (this.#yind) {
					if (line.indexOf(this.#yind) === 0) {
						this.emit("line", line);
						this.yamlishLine(line);
						return;
					} else this.yamlGarbage();
				}
				if (this.#current && !this.#yind && line === indent + "---\n") {
					this.#yind = indent;
					this.emit("line", line);
					return;
				}
				if (line.substring(0, 4) === "    ") {
					if (this.#maybeChild || this.#current && this.#current.buffered || lineTypes.subtestIndent.test(line)) {
						this.startChild(line);
						return;
					}
					const s = line.match(/( {4})+(.*\n)$/);
					if (s && s[2]?.charAt(0) !== " ") {
						const type = lineType(String(s[2]));
						if (type) {
							if (type[0] === "comment") {
								this.emit("line", line);
								this.emitComment(line);
							} else this.startChild(line);
							return;
						}
					}
				}
				if (lineTypes.comment.test(line)) {
					this.emitComment(line);
					return;
				}
				this.nonTap(line);
			}
			static parse(str, options = {}) {
				return parse$6(str, options);
			}
			static stringify(msg, options = {}) {
				return stringify(msg, options);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/counts.js
var Counts;
function init_counts() {
	return (init_counts = __esmMin((() => {
		Counts = class {
			total = 0;
			pass = 0;
			fail = 0;
			skip = 0;
			todo = 0;
			complete = 0;
			constructor(c) {
				if (c) Object.assign(this, c);
			}
			toJSON() {
				const c = {
					total: this.total,
					pass: this.pass
				};
				if (this.fail) c.fail = this.fail;
				if (this.todo) c.todo = this.todo;
				if (this.skip) c.skip = this.skip;
				if (this.complete) c.complete = this.complete;
				return c;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+stack@4.3.3/node_modules/@tapjs/stack/dist/esm/parse.js
var isCompiled, isLineRef, isCompiledCallSiteLine, lineRef, lineRefLoose, bareLineRefRe, bareLineRefLooseRe, parenLineRef, parenLineRefExec, parenLineRefLooseRe, trailingLineRefs, trailingLineRefsRe, evalOrigin, bareEvalOrigin, bareEvalOriginRe, withEvalOrigin, withEvalOriginRe, parseCallSiteLine, parseCallSiteLine_, compileLineRefParse, parseLineRefs;
function init_parse$1() {
	return (init_parse$1 = __esmMin((() => {
		isCompiled = Symbol("compiled call site line");
		isLineRef = (lr) => !!lr && typeof lr.lineNumber === "number" && typeof lr.columnNumber === "number";
		isCompiledCallSiteLine = (c) => !!c && typeof c === "object" && c[isCompiled] === true;
		lineRef = "(?:((?:node:|file:)?[^:]+):([1-9][0-9]*):([1-9][0-9]*)|(native))";
		lineRefLoose = "(?:(.+):([1-9][0-9]*):([1-9][0-9]*))";
		bareLineRefRe = new RegExp(`^(?:${lineRef})$`);
		bareLineRefLooseRe = new RegExp(`^${lineRefLoose}$`);
		parenLineRef = `\\(${lineRef}\\)`;
		parenLineRefExec = new RegExp(parenLineRef, "g");
		parenLineRefLooseRe = new RegExp(`([^(]+) \\(${lineRefLoose}\\)$`);
		trailingLineRefs = `((?: ${parenLineRef})+)$`;
		trailingLineRefsRe = new RegExp(trailingLineRefs);
		evalOrigin = `eval at(.*?)((?: ${parenLineRef})+)(?:, (${lineRef}(?: \\((${lineRef})\\))?))?`;
		bareEvalOrigin = `^${evalOrigin}$`;
		bareEvalOriginRe = new RegExp(bareEvalOrigin);
		withEvalOrigin = `(.*?) \\((${evalOrigin})\\)$`;
		withEvalOriginRe = new RegExp(withEvalOrigin);
		parseCallSiteLine = (line) => {
			const c = parseCallSiteLine_(line);
			const paren = c.fileName?.lastIndexOf(" (");
			if (c.fileName && paren && paren !== -1) {
				const s = c.fileName.substring(0, paren);
				const f = c.fileName.substring(paren + 2);
				c.fname += ` (${s}`;
				c.fileName = f;
			}
			if (c.fname && !c.fileName && !c.columnNumber && !c.lineNumber) {
				const bl = c.fname.match(bareLineRefLooseRe);
				if (bl) {
					c.fname = void 0;
					c.fileName = bl[1];
					c.lineNumber = +bl[2];
					c.columnNumber = +bl[3];
				} else {
					const pl = c.fname.match(parenLineRefLooseRe);
					if (pl) {
						c.fname = pl[1];
						c.fileName = pl[2];
						c.lineNumber = +pl[3];
						c.columnNumber = +pl[4];
					}
				}
			}
			return c;
		};
		parseCallSiteLine_ = (line) => {
			line = line.replace(/^\s+at (async )?/, "");
			const bm = line.match(bareLineRefRe);
			if (bm && bm[4] && !bm[1] && !bm[2] && !bm[3]) return {
				fileName: bm[4],
				[isCompiled]: true
			};
			if (bm) return {
				fileName: bm[1],
				lineNumber: +bm[2],
				columnNumber: +bm[3],
				[isCompiled]: true
			};
			const em = line.match(bareEvalOriginRe);
			if (em) return {
				...parseLineRefs(em[2]),
				fname: em[1]
			};
			const wem = line.match(withEvalOriginRe);
			if (wem) {
				const evalOrigin = parseCallSiteLine(wem[2]);
				return {
					...parseLineRefs(wem[9]),
					fname: wem[1],
					isEval: true,
					evalOrigin,
					[isCompiled]: true
				};
			}
			return parseLineRefs(line);
		};
		compileLineRefParse = (file, line, col, other) => {
			if (other === "native") return {
				isNative: true,
				[isCompiled]: true
			};
			else if (other) return {
				fileName: other,
				[isCompiled]: true
			};
			else if (file && line && col) return {
				fileName: file,
				lineNumber: +line,
				columnNumber: +col,
				[isCompiled]: true
			};
			else return {
				fname: file,
				[isCompiled]: true
			};
		};
		parseLineRefs = (line) => {
			const tm = line.match(trailingLineRefsRe);
			if (!tm) {
				const bm = line.match(bareLineRefRe);
				return bm ? compileLineRefParse(bm[1], bm[2], bm[3], bm[4]) : {
					fname: line,
					[isCompiled]: true
				};
			}
			const lineRefs = [];
			const tms = tm[0];
			let pre = line.substring(0, tm.index);
			let m;
			while (m = parenLineRefExec.exec(tms)) lineRefs.push(compileLineRefParse(m[1], m[2], m[3], m[4]));
			if (lineRefs.length === 1) {
				const bm = pre.match(bareLineRefRe);
				if (bm && bm[1] && bm[2] && bm[3]) {
					pre = pre.substring(0, bm.index);
					lineRefs.unshift({
						fileName: bm[1],
						lineNumber: +bm[2],
						columnNumber: +bm[3],
						[isCompiled]: true
					});
				}
			}
			const lastLR = lineRefs.pop();
			/* c8 ignore start */
			if (!lastLR) return {
				fname: line,
				[isCompiled]: true
			};
			/* c8 ignore stop */
			const generated = lineRefs.pop();
			/* c8 ignore start */
			pre += lineRefs.map((lr) => isLineRef(lr) ? ` (${lr.fileName}:${lr.lineNumber}:${lr.columnNumber})` : lr.isNative ? ` (native)` : lr.fileName ? ` (${lr.fileName})` : "").join("");
			return {
				fname: pre,
				generated: isLineRef(generated) ? generated : void 0,
				...lastLR,
				[isCompiled]: true
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+stack@4.3.3/node_modules/@tapjs/stack/dist/esm/call-site-like.js
var import___vite_browser_external$101, import___vite_browser_external$102, import___vite_browser_external$103, methodRe, isCallSite, CallSiteLike;
function init_call_site_like() {
	return (init_call_site_like = __esmMin((() => {
		import___vite_browser_external$101 = require___vite_browser_external();
		import___vite_browser_external$102 = require___vite_browser_external();
		import___vite_browser_external$103 = require___vite_browser_external();
		init_parse$1();
		methodRe = /^(.*?) \[as (.*?)\]$/;
		isCallSite = (c) => !!c && typeof c === "object" && c.constructor?.name === "CallSite";
		CallSiteLike = class CallSiteLike {
			static prepareStackTrace(e, c) {
				return c.map((c) => new CallSiteLike(e, c));
			}
			#fileName;
			#cwd;
			lineNumber;
			columnNumber;
			this;
			evalOrigin;
			function;
			typeName;
			methodName;
			functionName;
			isEval;
			isNative;
			isToplevel;
			isConstructor;
			generated;
			#sourceMap;
			get fileName() {
				return this.#relativize(this.#fileName);
			}
			get absoluteFileName() {
				if (!this.#fileName) return this.#fileName;
				else if (this.#fileName.startsWith("file://")) return (0, import___vite_browser_external$103.fileURLToPath)(this.#fileName);
				else return this.#fileName;
			}
			get cwd() {
				return this.#cwd;
			}
			set cwd(cwd) {
				if (cwd === void 0) {
					if (this.generated) this.generated.fileName = this.#derelativize(this.generated?.fileName);
				}
				this.#cwd = cwd?.replace(/\\/g, "/");
				if (cwd !== void 0) {
					if (this.generated) this.generated.fileName = this.#relativize(this.generated?.fileName);
				}
				if (this.evalOrigin) this.evalOrigin.cwd = cwd;
			}
			constructor(e, c) {
				if (typeof c === "string") c = parseCallSiteLine(c);
				if (isCallSite(c)) {
					const fileName = c.getFileName();
					this.#fileName = typeof fileName === "string" ? fileName : null;
					this.lineNumber = c.getLineNumber();
					this.columnNumber = c.getColumnNumber();
					this.this = c.getThis();
					const evalOrigin = c.getEvalOrigin();
					if (evalOrigin) this.evalOrigin = new CallSiteLike(e, evalOrigin);
					this.function = c.getFunction();
					this.typeName = c.getTypeName();
					this.methodName = c.getMethodName();
					this.functionName = c.getFunctionName();
					this.isEval = c.isEval();
					this.isNative = c.isNative();
					this.isToplevel = c.isToplevel();
					this.isConstructor = c.isConstructor();
				} else if (isCompiledCallSiteLine(c)) {
					this.isEval = !!c.isEval;
					this.isToplevel = false;
					if (c.evalOrigin) this.evalOrigin = new CallSiteLike(e, c.evalOrigin);
					this.lineNumber = c.lineNumber === void 0 ? null : c.lineNumber;
					this.columnNumber = c.columnNumber === void 0 ? null : c.columnNumber;
					const fileName = c.fileName;
					this.#fileName = typeof fileName === "string" ? fileName : null;
					const { generated } = c;
					if (generated) {
						this.generated = generated;
						this.generated.fileName = this.#relativize(generated.fileName);
					}
					let fname = c.fname?.trim();
					let method = null;
					this.isNative = !!c.isNative;
					if (fname) {
						if (fname.startsWith("new ")) {
							this.isConstructor = true;
							fname = fname.substring(4).trim();
						} else this.isConstructor = false;
						this.methodName = null;
						const methodMatch = fname.match(methodRe);
						if (methodMatch) {
							fname = methodMatch[1];
							method = methodMatch[2];
						}
						const dots = fname.split(".");
						const m = dots.pop();
						if (m !== void 0) {
							this.typeName = dots.join(".").trim() || null;
							this.methodName = method || m;
							if (this.methodName.match(/^get |set /)) this.methodName = this.methodName.substring(4);
							this.functionName = m;
						} else {
							this.functionName = null;
							this.typeName = null;
						}
					} else {
						this.isConstructor = false;
						this.typeName = null;
						this.functionName = null;
						this.methodName = null;
					}
				} else throw new Error("invalid call site information provided");
				if (this.typeName && this.functionName && !this.functionName.startsWith(this.typeName)) this.functionName = `${this.typeName}.${this.functionName}`;
				else if (this.functionName === this.methodName) this.methodName = null;
				if (this.#fileName && isCallSite(c) && !this.#sourceMap && !this.#fileName.startsWith("node:")) {
					this.#sourceMap = (0, import___vite_browser_external$101.findSourceMap)(this.#fileName);
					if (this.#sourceMap && typeof this.lineNumber === "number") {
						const payload = this.#sourceMap.findEntry(
							/* c8 ignore start */
							Math.max(0, this.lineNumber - 1),
							Math.max(0, (this.columnNumber || 0) - 1)
						);
						if (payload) {
							const offset = [this.lineNumber - payload.generatedLine, (this.columnNumber || 1) - payload.generatedColumn];
							const originalLine = payload.originalLine + offset[0];
							const originalColumn = payload.originalColumn + offset[1];
							const genFilename = this.#relativize(this.#fileName);
							this.generated = {
								/* c8 ignore start */
								fileName: this.#relativize(genFilename || null),
								/* c8 ignore stop */
								lineNumber: this.lineNumber,
								columnNumber: this.columnNumber
							};
							this.#fileName = payload.originalSource;
							this.lineNumber = originalLine;
							this.columnNumber = originalColumn;
						}
					}
				}
			}
			#relativize(fileName) {
				let f = fileName;
				if (!f) return f;
				if (f.startsWith("node:")) return f;
				if (f.startsWith("file://")) f = (0, import___vite_browser_external$103.fileURLToPath)(f);
				if (this.#cwd === void 0) return f;
				else f = f.replace(/\\/g, "/");
				try {
					const rel = (0, import___vite_browser_external$102.relative)(this.#cwd, f);
					return rel.length < f.length ? rel : f;
				} catch {
					return f;
				}
			}
			#derelativize(fileName) {
				let f = fileName;
				if (!f) return f;
				if (f.startsWith("node:")) return f;
				if (f.startsWith("file://")) f = (0, import___vite_browser_external$103.fileURLToPath)(f);
				if (this.#cwd === void 0) return f;
				try {
					return (0, import___vite_browser_external$102.resolve)(this.#cwd, f);
				} catch {
					return f;
				}
			}
			toString(jsStyle = false) {
				const { fileName, lineNumber, columnNumber, generated } = jsStyle && this.generated?.fileName && this.fileName && this.generated.fileName !== this.fileName && ((0, import___vite_browser_external$102.isAbsolute)(this.fileName) || this.fileName.startsWith("..")) && this.generated ? {
					fileName: this.#derelativize(this.generated.fileName),
					lineNumber: this.generated.lineNumber,
					columnNumber: this.generated.columnNumber,
					generated: void 0
				} : jsStyle ? {
					fileName: this.#derelativize(this.fileName),
					lineNumber: this.lineNumber,
					columnNumber: this.columnNumber,
					generated: void 0
				} : this;
				const loc = {
					fileName,
					lineNumber,
					columnNumber,
					generated
				};
				for (const l of [loc, loc.generated]) if (l?.fileName) l.fileName = jsStyle ? this.#derelativize(l.fileName) : this.#relativize(l.fileName);
				let fname = this.functionName || "";
				let tn = "";
				let tnGet = "";
				let tnSet = "";
				if (this.typeName) {
					const mn = this.methodName || "<anonymous>";
					tn = this.typeName + "." + mn;
					tnGet = this.typeName + ".get " + mn;
					tnSet = this.typeName + ".set " + mn;
				}
				if (!fname && tn) fname = tn;
				const mn = this.methodName;
				if (fname && tn && mn && fname !== tn && fname !== tnGet && fname !== tnSet) fname += ` [as ${mn}]`;
				if (this.isConstructor && fname) fname = `new ${fname}`;
				let ev = "";
				const nat = this.isNative ? "native" : "";
				let file = loc.fileName || "";
				const hasLC = loc.lineNumber && loc.columnNumber;
				if (this.evalOrigin) {
					ev = `eval at ${this.evalOrigin.toString(jsStyle)}`;
					if (hasLC) {
						let lr = `${loc.fileName || "<anonymous>"}:${loc.lineNumber}:${loc.columnNumber}`;
						if (loc.generated && loc.generated.fileName) {
							const f = loc.generated.fileName;
							const { lineNumber: l, columnNumber: c } = loc.generated;
							lr = `${f}:${l}:${c} (${lr})`;
						}
						ev += `, ${lr}`;
					}
					/* c8 ignore start */
					ev = fname ? ` (${ev})` : ev;
					/* c8 ignore stop */
					return `${fname}${ev}`;
				}
				if (file || hasLC) {
					if (hasLC) {
						/* c8 ignore start */
						file = file || "<anonymous>";
						/* c8 ignore stop */
						file += `:${loc.lineNumber}:${loc.columnNumber}`;
					}
				} else if (nat) file = "native";
				else file = "";
				/* c8 ignore stop */
				let g = "";
				if (loc.generated && loc.generated.fileName) {
					const { fileName, lineNumber, columnNumber } = loc.generated;
					g = fileName;
					/* c8 ignore start */
					if (!g) g = "";
					/* c8 ignore stop */
					if (g === loc.fileName) g = "";
					if (g) {
						if (typeof lineNumber === "number" && typeof columnNumber === "number") g += `:${lineNumber}:${columnNumber}`;
						if (ev || fname) g = ` (${g})`;
					}
				}
				if (file && (ev || fname || g)) file = ` (${file})`;
				return `${jsStyle ? "    at " : ""}${fname}${ev}${g}${file}`;
			}
			toJSON() {
				const { fileName, lineNumber, columnNumber, evalOrigin, typeName, methodName, functionName, isEval, isNative, isToplevel, isConstructor, generated } = this;
				const json = {};
				if (fileName !== null) json.fileName = fileName;
				if (lineNumber || lineNumber === 0) json.lineNumber = lineNumber;
				if (columnNumber || columnNumber === 0) json.columnNumber = columnNumber;
				if (evalOrigin) json.evalOrigin = evalOrigin.toJSON();
				if (typeName !== null) json.typeName = typeName;
				if (methodName !== null) json.methodName = methodName;
				if (functionName !== null) json.functionName = functionName;
				if (isEval) json.isEval = isEval;
				if (isNative) json.isNative = isNative;
				if (isToplevel) json.isToplevel = isToplevel;
				if (isConstructor) json.isConstructor = isConstructor;
				if (generated && generated.fileName) {
					const f = this.#relativize(generated.fileName);
					if (f && typeof f === "string" && (f !== json.fileName || f === "<anonymous>")) {
						const gen = {};
						gen.fileName = f;
						if (generated.lineNumber) gen.lineNumber = generated.lineNumber;
						if (generated.columnNumber) gen.columnNumber = generated.columnNumber;
						if (Object.keys(gen).length > 0) json.generated = gen;
					}
				}
				return json;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+stack@4.3.3/node_modules/@tapjs/stack/dist/esm/require-resolve.js
var import___vite_browser_external$100, resolve$17, requireResolve;
function init_require_resolve() {
	return (init_require_resolve = __esmMin((() => {
		import___vite_browser_external$100 = require___vite_browser_external();
		({resolve: resolve$17} = (0, import___vite_browser_external$100.createRequire)(import.meta.url));
		requireResolve = (s) => {
			try {
				return resolve$17(s);
			} catch {
				return null;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+stack@4.3.3/node_modules/@tapjs/stack/dist/esm/index.js
function capture$1(limit = 0, fn = capture$1) {
	/* c8 ignore start */
	if (capturing) return [];
	/* c8 ignore stop */
	capturing = true;
	if (typeof limit === "function") {
		fn = limit;
		limit = 0;
	}
	const { prepareStackTrace, stackTraceLimit } = Error;
	Error.prepareStackTrace = CallSiteLike.prepareStackTrace;
	if (limit) Error.stackTraceLimit = limit + 10;
	const obj = { stack: [] };
	Error.captureStackTrace(obj, fn);
	const { stack } = obj;
	Object.assign(Error, {
		prepareStackTrace,
		stackTraceLimit
	});
	const st = clean(stack);
	capturing = false;
	return limit === 0 ? st : st.slice(0, limit);
}
function captureString(limit = Infinity, fn = captureString) {
	if (typeof limit === "function") {
		fn = limit;
		limit = 0;
	}
	const stack = capture$1(limit, fn);
	return (limit === 0 ? stack : stack.slice(0, limit)).map((c) => String(c) + "\n").join("");
}
var import___vite_browser_external$98, import___vite_browser_external$99, regExpEscape, cwd$1, filterNodeInternals, ignoredPackages, dirty, addIgnoredPackage, removeIgnoredPackage, getIgnoredPackages, getTestBuiltPath, buildIgnoredPackages, ignoredPackagesRE, filterIgnoredPackages, isErrorStackHead, filter, clean, capturing, at$2, captureError, parseStack, expandStack;
function init_esm$3() {
	return (init_esm$3 = __esmMin((() => {
		import___vite_browser_external$98 = require___vite_browser_external();
		import___vite_browser_external$99 = require___vite_browser_external();
		init_call_site_like();
		init_require_resolve();
		regExpEscape = (s) => s.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
		cwd$1 = typeof process === "object" && process && typeof process.cwd === "function" ? process.cwd() : void 0;
		filterNodeInternals = true;
		ignoredPackages = [
			"@tapjs",
			"@isaacs/ts-node-temp-fork-for-pr-2009",
			"pirates",
			"function-loop",
			"@cspotcode/source-map-support",
			"signal-exit",
			"async-hook-domain"
		];
		dirty = false;
		addIgnoredPackage = (s) => {
			if (ignoredPackages.indexOf(s) === -1) {
				ignoredPackages.push(s);
				dirty = true;
			}
		};
		removeIgnoredPackage = (s) => {
			const i = ignoredPackages.indexOf(s);
			if (i !== -1) {
				ignoredPackages.splice(i, 1);
				dirty = true;
			}
		};
		getIgnoredPackages = () => Object.freeze(ignoredPackages.slice(0));
		getTestBuiltPath = () => {
			const p = requireResolve("@tapjs/test");
			/* c8 ignore start */
			if (!p) return "";
			/* c8 ignore stop */
			return (0, import___vite_browser_external$99.resolve)(p, "../../../test-built");
		};
		buildIgnoredPackages = () => {
			/* c8 ignore start */
			if (!ignoredPackages.length) return void 0;
			const nm = `[/\\\\]node_modules[/\\\\](?:${ignoredPackages.map((s) => regExpEscape(s)).join("|")})([/\\\\]|$)`;
			const built = ignoredPackages.includes("@tapjs") || ignoredPackages.includes("@tapjs/test") ? getTestBuiltPath() : "";
			const re = built ? `${built}([/\\\\].*|$)|${nm}` : nm;
			return new RegExp(re);
		};
		ignoredPackagesRE = buildIgnoredPackages();
		filterIgnoredPackages = true;
		isErrorStackHead = (c) => !!c && c.lineNumber === null && c.columnNumber === null && c.this === void 0 && c.evalOrigin === void 0 && c.function === void 0 && c.typeName === null && c.methodName === null && (typeof c.functionName === "string" || !c.functionName) && c.isEval === false && c.isNative === false && c.isToplevel === false && c.isConstructor === false && c.generated === void 0;
		filter = (c) => {
			const s = c.fileName;
			/* c8 ignore start */
			if (!s) return true;
			/* c8 ignore stop */
			if (dirty && filterIgnoredPackages) {
				ignoredPackagesRE = buildIgnoredPackages();
				dirty = false;
			}
			return (!filterNodeInternals || !(s.startsWith("node:") || import___vite_browser_external$98.builtinModules.includes(s))) && (!filterIgnoredPackages || !ignoredPackagesRE?.test(s));
		};
		clean = (c) => {
			const filtered = c.filter(filter);
			while (isErrorStackHead(filtered[0])) filtered.shift();
			if (cwd$1 !== void 0) for (const c of filtered) c.cwd = cwd$1;
			return filtered;
		};
		capturing = false;
		at$2 = (fn = at$2) => {
			const [site] = capture$1(1, fn);
			return site;
		};
		captureError = (e) => {
			const { message = "", name = "", code } = e;
			const stack = typeof e.stack === "string" ? e.stack : "";
			const head = name && message ? `${name}: ${message}\n` : "";
			const errnoHead = name && message && code ? `${name} [${code}]: ${message}` : "";
			const cleanHead = !!head && stack.startsWith(head);
			const cleanErrnoHead = !!errnoHead && stack.startsWith(errnoHead);
			const s = cleanHead ? stack.substring(head.length) : cleanErrnoHead ? stack.substring(errnoHead.length) : stack;
			const cleaned = clean(s.trimEnd().split("\n").filter((l) => !!l).map((line) => new CallSiteLike(e, line)));
			return cleanHead ? cleaned : cleaned.filter((c) => !isErrorStackHead(c));
		};
		parseStack = (s) => clean(s.trimEnd().split("\n").filter((l) => !!l.trim()).map((line) => new CallSiteLike(null, line)));
		expandStack = (s) => {
			if (!s) return "";
			if (typeof s === "string") return expandStack(parseStack(s));
			return clean(s).map((c) => c.toString(true) + "\n").join("");
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/base.js
var Diff;
function init_base() {
	return (init_base = __esmMin((() => {
		Diff = class {
			diff(oldStr, newStr, options = {}) {
				let callback;
				if (typeof options === "function") {
					callback = options;
					options = {};
				} else if ("callback" in options) callback = options.callback;
				const oldString = this.castInput(oldStr, options);
				const newString = this.castInput(newStr, options);
				const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
				const newTokens = this.removeEmpty(this.tokenize(newString, options));
				return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
			}
			diffWithOptionsObj(oldTokens, newTokens, options, callback) {
				var _a;
				const done = (value) => {
					value = this.postProcess(value, options);
					if (callback) {
						setTimeout(function() {
							callback(value);
						}, 0);
						return;
					} else return value;
				};
				const newLen = newTokens.length, oldLen = oldTokens.length;
				let editLength = 1;
				let maxEditLength = newLen + oldLen;
				if (options.maxEditLength != null) maxEditLength = Math.min(maxEditLength, options.maxEditLength);
				const maxExecutionTime = (_a = options.timeout) !== null && _a !== void 0 ? _a : Infinity;
				const abortAfterTimestamp = Date.now() + maxExecutionTime;
				const bestPath = [{
					oldPos: -1,
					lastComponent: void 0
				}];
				let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
				if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
				let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
				const execEditLength = () => {
					for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
						let basePath;
						const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
						if (removePath) bestPath[diagonalPath - 1] = void 0;
						let canAdd = false;
						if (addPath) {
							const addPathNewPos = addPath.oldPos - diagonalPath;
							canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
						}
						const canRemove = removePath && removePath.oldPos + 1 < oldLen;
						if (!canAdd && !canRemove) {
							bestPath[diagonalPath] = void 0;
							continue;
						}
						if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) basePath = this.addToPath(addPath, true, false, 0, options);
						else basePath = this.addToPath(removePath, false, true, 1, options);
						newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
						if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
						else {
							bestPath[diagonalPath] = basePath;
							if (basePath.oldPos + 1 >= oldLen) maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
							if (newPos + 1 >= newLen) minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
						}
					}
					editLength++;
				};
				if (callback) (function exec() {
					setTimeout(function() {
						if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) return callback(void 0);
						if (!execEditLength()) exec();
					}, 0);
				})();
				else while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
					const ret = execEditLength();
					if (ret) return ret;
				}
			}
			addToPath(path, added, removed, oldPosInc, options) {
				const last = path.lastComponent;
				if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) return {
					oldPos: path.oldPos + oldPosInc,
					lastComponent: {
						count: last.count + 1,
						added,
						removed,
						previousComponent: last.previousComponent
					}
				};
				else return {
					oldPos: path.oldPos + oldPosInc,
					lastComponent: {
						count: 1,
						added,
						removed,
						previousComponent: last
					}
				};
			}
			extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
				const newLen = newTokens.length, oldLen = oldTokens.length;
				let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
				while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
					newPos++;
					oldPos++;
					commonCount++;
					if (options.oneChangePerToken) basePath.lastComponent = {
						count: 1,
						previousComponent: basePath.lastComponent,
						added: false,
						removed: false
					};
				}
				if (commonCount && !options.oneChangePerToken) basePath.lastComponent = {
					count: commonCount,
					previousComponent: basePath.lastComponent,
					added: false,
					removed: false
				};
				basePath.oldPos = oldPos;
				return newPos;
			}
			equals(left, right, options) {
				if (options.comparator) return options.comparator(left, right);
				else return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
			}
			removeEmpty(array) {
				const ret = [];
				for (let i = 0; i < array.length; i++) if (array[i]) ret.push(array[i]);
				return ret;
			}
			castInput(value, options) {
				return value;
			}
			tokenize(value, options) {
				return Array.from(value);
			}
			join(chars) {
				return chars.join("");
			}
			postProcess(changeObjects, options) {
				return changeObjects;
			}
			get useLongestToken() {
				return false;
			}
			buildValues(lastComponent, newTokens, oldTokens) {
				const components = [];
				let nextComponent;
				while (lastComponent) {
					components.push(lastComponent);
					nextComponent = lastComponent.previousComponent;
					delete lastComponent.previousComponent;
					lastComponent = nextComponent;
				}
				components.reverse();
				const componentLen = components.length;
				let componentPos = 0, newPos = 0, oldPos = 0;
				for (; componentPos < componentLen; componentPos++) {
					const component = components[componentPos];
					if (!component.removed) {
						if (!component.added && this.useLongestToken) {
							let value = newTokens.slice(newPos, newPos + component.count);
							value = value.map(function(value, i) {
								const oldValue = oldTokens[oldPos + i];
								return oldValue.length > value.length ? oldValue : value;
							});
							component.value = this.join(value);
						} else component.value = this.join(newTokens.slice(newPos, newPos + component.count));
						newPos += component.count;
						if (!component.added) oldPos += component.count;
					} else {
						component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
						oldPos += component.count;
					}
				}
				return components;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/character.js
var CharacterDiff;
function init_character() {
	return (init_character = __esmMin((() => {
		init_base();
		CharacterDiff = class extends Diff {};
		new CharacterDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/util/string.js
function longestCommonPrefix(str1, str2) {
	let i = 0;
	for (; i < str1.length && i < str2.length; i++) if (str1[i] != str2[i]) return str1.slice(0, i);
	return str1.slice(0, i);
}
function longestCommonSuffix(str1, str2) {
	let i;
	if (!str1 || !str2 || str1[str1.length - 1] != str2[str2.length - 1]) return "";
	for (i = 0; i < str1.length && i < str2.length; i++) if (str1[str1.length - (i + 1)] != str2[str2.length - (i + 1)]) return str1.slice(-i);
	return str1.slice(-i);
}
function replacePrefix(string, oldPrefix, newPrefix) {
	if (string.slice(0, oldPrefix.length) != oldPrefix) throw Error(`string ${JSON.stringify(string)} doesn't start with prefix ${JSON.stringify(oldPrefix)}; this is a bug`);
	return newPrefix + string.slice(oldPrefix.length);
}
function replaceSuffix(string, oldSuffix, newSuffix) {
	if (!oldSuffix) return string + newSuffix;
	if (string.slice(-oldSuffix.length) != oldSuffix) throw Error(`string ${JSON.stringify(string)} doesn't end with suffix ${JSON.stringify(oldSuffix)}; this is a bug`);
	return string.slice(0, -oldSuffix.length) + newSuffix;
}
function removePrefix(string, oldPrefix) {
	return replacePrefix(string, oldPrefix, "");
}
function removeSuffix(string, oldSuffix) {
	return replaceSuffix(string, oldSuffix, "");
}
function maximumOverlap(string1, string2) {
	return string2.slice(0, overlapCount(string1, string2));
}
function overlapCount(a, b) {
	let startA = 0;
	if (a.length > b.length) startA = a.length - b.length;
	let endB = b.length;
	if (a.length < b.length) endB = a.length;
	const map = Array(endB);
	let k = 0;
	map[0] = 0;
	for (let j = 1; j < endB; j++) {
		if (b[j] == b[k]) map[j] = map[k];
		else map[j] = k;
		while (k > 0 && b[j] != b[k]) k = map[k];
		if (b[j] == b[k]) k++;
	}
	k = 0;
	for (let i = startA; i < a.length; i++) {
		while (k > 0 && a[i] != b[k]) k = map[k];
		if (a[i] == b[k]) k++;
	}
	return k;
}
/**
* Split a string into segments using a word segmenter, merging consecutive
* segments if they are both whitespace segments. Whitespace segments can
* appear adjacent to one another for two reasons:
* - newlines always get their own segment
* - where a diacritic is attached to a whitespace character in the text, the
*   segment ends after the diacritic, so e.g. " \u0300 " becomes two segments.
* This function therefore runs the segmenter's .segment() method and then
* merges consecutive segments of whitespace into a single part.
*/
function segment(string, segmenter) {
	const parts = [];
	for (const segmentObj of Array.from(segmenter.segment(string))) {
		const segment = segmentObj.segment;
		if (parts.length && /\s/.test(parts[parts.length - 1]) && /\s/.test(segment)) parts[parts.length - 1] += segment;
		else parts.push(segment);
	}
	return parts;
}
function trailingWs(string, segmenter) {
	if (segmenter) return leadingAndTrailingWs(string, segmenter)[1];
	let i;
	for (i = string.length - 1; i >= 0; i--) if (!string[i].match(/\s/)) break;
	return string.substring(i + 1);
}
function leadingWs(string, segmenter) {
	if (segmenter) return leadingAndTrailingWs(string, segmenter)[0];
	const match = string.match(/^\s*/);
	return match ? match[0] : "";
}
function leadingAndTrailingWs(string, segmenter) {
	if (!segmenter) return [leadingWs(string), trailingWs(string)];
	if (segmenter.resolvedOptions().granularity != "word") throw new Error("The segmenter passed must have a granularity of \"word\"");
	const segments = segment(string, segmenter);
	const firstSeg = segments[0];
	const lastSeg = segments[segments.length - 1];
	return [/\s/.test(firstSeg) ? firstSeg : "", /\s/.test(lastSeg) ? lastSeg : ""];
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/word.js
function dedupeWhitespaceInChangeObjects(startKeep, deletion, insertion, endKeep, segmenter) {
	if (deletion && insertion) {
		const [oldWsPrefix, oldWsSuffix] = leadingAndTrailingWs(deletion.value, segmenter);
		const [newWsPrefix, newWsSuffix] = leadingAndTrailingWs(insertion.value, segmenter);
		if (startKeep) {
			const commonWsPrefix = longestCommonPrefix(oldWsPrefix, newWsPrefix);
			startKeep.value = replaceSuffix(startKeep.value, newWsPrefix, commonWsPrefix);
			deletion.value = removePrefix(deletion.value, commonWsPrefix);
			insertion.value = removePrefix(insertion.value, commonWsPrefix);
		}
		if (endKeep) {
			const commonWsSuffix = longestCommonSuffix(oldWsSuffix, newWsSuffix);
			endKeep.value = replacePrefix(endKeep.value, newWsSuffix, commonWsSuffix);
			deletion.value = removeSuffix(deletion.value, commonWsSuffix);
			insertion.value = removeSuffix(insertion.value, commonWsSuffix);
		}
	} else if (insertion) {
		if (startKeep) {
			const ws = leadingWs(insertion.value, segmenter);
			insertion.value = insertion.value.substring(ws.length);
		}
		if (endKeep) {
			const ws = leadingWs(endKeep.value, segmenter);
			endKeep.value = endKeep.value.substring(ws.length);
		}
	} else if (startKeep && endKeep) {
		const newWsFull = leadingWs(endKeep.value, segmenter), [delWsStart, delWsEnd] = leadingAndTrailingWs(deletion.value, segmenter);
		const newWsStart = longestCommonPrefix(newWsFull, delWsStart);
		deletion.value = removePrefix(deletion.value, newWsStart);
		const newWsEnd = longestCommonSuffix(removePrefix(newWsFull, newWsStart), delWsEnd);
		deletion.value = removeSuffix(deletion.value, newWsEnd);
		endKeep.value = replacePrefix(endKeep.value, newWsFull, newWsEnd);
		startKeep.value = replaceSuffix(startKeep.value, newWsFull, newWsFull.slice(0, newWsFull.length - newWsEnd.length));
	} else if (endKeep) {
		const endKeepWsPrefix = leadingWs(endKeep.value, segmenter);
		const overlap = maximumOverlap(trailingWs(deletion.value, segmenter), endKeepWsPrefix);
		deletion.value = removeSuffix(deletion.value, overlap);
	} else if (startKeep) {
		const overlap = maximumOverlap(trailingWs(startKeep.value, segmenter), leadingWs(deletion.value, segmenter));
		deletion.value = removePrefix(deletion.value, overlap);
	}
}
var extendedWordChars, tokenizeIncludingWhitespace, WordDiff, WordsWithSpaceDiff;
function init_word() {
	return (init_word = __esmMin((() => {
		init_base();
		extendedWordChars = "a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
		tokenizeIncludingWhitespace = new RegExp(`[${extendedWordChars}]+|\\s+|[^${extendedWordChars}]`, "ug");
		WordDiff = class extends Diff {
			equals(left, right, options) {
				if (options.ignoreCase) {
					left = left.toLowerCase();
					right = right.toLowerCase();
				}
				return left.trim() === right.trim();
			}
			tokenize(value, options = {}) {
				let parts;
				if (options.intlSegmenter) {
					const segmenter = options.intlSegmenter;
					if (segmenter.resolvedOptions().granularity != "word") throw new Error("The segmenter passed must have a granularity of \"word\"");
					parts = segment(value, segmenter);
				} else parts = value.match(tokenizeIncludingWhitespace) || [];
				const tokens = [];
				let prevPart = null;
				parts.forEach((part) => {
					if (/\s/.test(part)) {
						if (prevPart == null) tokens.push(part);
						else tokens.push(tokens.pop() + part);
					} else if (prevPart != null && /\s/.test(prevPart)) {
						if (tokens[tokens.length - 1] == prevPart) tokens.push(tokens.pop() + part);
						else tokens.push(prevPart + part);
					} else tokens.push(part);
					prevPart = part;
				});
				return tokens;
			}
			join(tokens) {
				return tokens.map((token, i) => {
					if (i == 0) return token;
					else return token.replace(/^\s+/, "");
				}).join("");
			}
			postProcess(changes, options) {
				if (!changes || options.oneChangePerToken) return changes;
				let lastKeep = null;
				let insertion = null;
				let deletion = null;
				changes.forEach((change) => {
					if (change.added) insertion = change;
					else if (change.removed) deletion = change;
					else {
						if (insertion || deletion) dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, change, options.intlSegmenter);
						lastKeep = change;
						insertion = null;
						deletion = null;
					}
				});
				if (insertion || deletion) dedupeWhitespaceInChangeObjects(lastKeep, deletion, insertion, null, options.intlSegmenter);
				return changes;
			}
		};
		new WordDiff();
		WordsWithSpaceDiff = class extends Diff {
			tokenize(value) {
				const regex = new RegExp(`(\\r?\\n)|[${extendedWordChars}]+|[^\\S\\n\\r]+|[^${extendedWordChars}]`, "ug");
				return value.match(regex) || [];
			}
		};
		new WordsWithSpaceDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/line.js
function diffLines(oldStr, newStr, options) {
	return lineDiff.diff(oldStr, newStr, options);
}
function tokenize(value, options) {
	if (options.stripTrailingCr) value = value.replace(/\r\n/g, "\n");
	const retLines = [], linesAndNewlines = value.split(/(\n|\r\n)/);
	if (!linesAndNewlines[linesAndNewlines.length - 1]) linesAndNewlines.pop();
	for (let i = 0; i < linesAndNewlines.length; i++) {
		const line = linesAndNewlines[i];
		if (i % 2 && !options.newlineIsToken) retLines[retLines.length - 1] += line;
		else retLines.push(line);
	}
	return retLines;
}
var LineDiff, lineDiff;
function init_line() {
	return (init_line = __esmMin((() => {
		init_base();
		LineDiff = class extends Diff {
			constructor() {
				super(...arguments);
				this.tokenize = tokenize;
			}
			equals(left, right, options) {
				if (options.ignoreWhitespace) {
					if (!options.newlineIsToken || !left.includes("\n")) left = left.trim();
					if (!options.newlineIsToken || !right.includes("\n")) right = right.trim();
				} else if (options.ignoreNewlineAtEof && !options.newlineIsToken) {
					if (left.endsWith("\n")) left = left.slice(0, -1);
					if (right.endsWith("\n")) right = right.slice(0, -1);
				}
				return super.equals(left, right, options);
			}
		};
		lineDiff = new LineDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/sentence.js
function isSentenceEndPunct(char) {
	return char == "." || char == "!" || char == "?";
}
var SentenceDiff;
function init_sentence() {
	return (init_sentence = __esmMin((() => {
		init_base();
		SentenceDiff = class extends Diff {
			tokenize(value) {
				var _a;
				const result = [];
				let tokenStartI = 0;
				for (let i = 0; i < value.length; i++) {
					if (i == value.length - 1) {
						result.push(value.slice(tokenStartI));
						break;
					}
					if (isSentenceEndPunct(value[i]) && value[i + 1].match(/\s/)) {
						result.push(value.slice(tokenStartI, i + 1));
						i = tokenStartI = i + 1;
						while ((_a = value[i + 1]) === null || _a === void 0 ? void 0 : _a.match(/\s/)) i++;
						result.push(value.slice(tokenStartI, i + 1));
						tokenStartI = i + 1;
					}
				}
				return result;
			}
		};
		new SentenceDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/css.js
var CssDiff;
function init_css() {
	return (init_css = __esmMin((() => {
		init_base();
		CssDiff = class extends Diff {
			tokenize(value) {
				return value.split(/([{}:;,]|\s+)/);
			}
		};
		new CssDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/json.js
function canonicalize(obj, stack, replacementStack, replacer, key) {
	stack = stack || [];
	replacementStack = replacementStack || [];
	if (replacer) obj = replacer(key === void 0 ? "" : key, obj);
	let i = 0;
	for (; i < stack.length; i += 1) if (stack[i] === obj) return replacementStack[i];
	let canonicalizedObj;
	if ("[object Array]" === Object.prototype.toString.call(obj)) {
		stack.push(obj);
		canonicalizedObj = new Array(obj.length);
		replacementStack.push(canonicalizedObj);
		for (i = 0; i < obj.length; i += 1) canonicalizedObj[i] = canonicalize(obj[i], stack, replacementStack, replacer, String(i));
		stack.pop();
		replacementStack.pop();
		return canonicalizedObj;
	}
	if (obj && obj.toJSON) obj = obj.toJSON();
	if (typeof obj === "object" && obj !== null) {
		stack.push(obj);
		canonicalizedObj = {};
		replacementStack.push(canonicalizedObj);
		const sortedKeys = [];
		let key;
		for (key in obj)
 /* istanbul ignore else */
		if (Object.prototype.hasOwnProperty.call(obj, key)) sortedKeys.push(key);
		sortedKeys.sort();
		for (i = 0; i < sortedKeys.length; i += 1) {
			key = sortedKeys[i];
			canonicalizedObj[key] = canonicalize(obj[key], stack, replacementStack, replacer, key);
		}
		stack.pop();
		replacementStack.pop();
	} else canonicalizedObj = obj;
	return canonicalizedObj;
}
var JsonDiff;
function init_json() {
	return (init_json = __esmMin((() => {
		init_base();
		init_line();
		JsonDiff = class extends Diff {
			constructor() {
				super(...arguments);
				this.tokenize = tokenize;
			}
			get useLongestToken() {
				return true;
			}
			castInput(value, options) {
				const { undefinedReplacement, stringifyReplacer = (k, v) => typeof v === "undefined" ? undefinedReplacement : v } = options;
				return typeof value === "string" ? value : JSON.stringify(canonicalize(value, null, null, stringifyReplacer), null, "  ");
			}
			equals(left, right, options) {
				return super.equals(left.replace(/,([\r\n])/g, "$1"), right.replace(/,([\r\n])/g, "$1"), options);
			}
		};
		new JsonDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/diff/array.js
var ArrayDiff;
function init_array() {
	return (init_array = __esmMin((() => {
		init_base();
		ArrayDiff = class extends Diff {
			tokenize(value) {
				return value.slice();
			}
			join(value) {
				return value;
			}
			removeEmpty(value) {
				return value;
			}
		};
		new ArrayDiff();
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/patch/create.js
function structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
	let optionsObj;
	if (!options) optionsObj = {};
	else if (typeof options === "function") optionsObj = { callback: options };
	else optionsObj = options;
	if (typeof optionsObj.context === "undefined") optionsObj.context = 4;
	const context = optionsObj.context;
	if (optionsObj.newlineIsToken) throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
	if (!optionsObj.callback) return diffLinesResultToPatch(diffLines(oldStr, newStr, optionsObj));
	else {
		const { callback } = optionsObj;
		diffLines(oldStr, newStr, Object.assign(Object.assign({}, optionsObj), { callback: (diff) => {
			const patch = diffLinesResultToPatch(diff);
			callback(patch);
		} }));
	}
	function diffLinesResultToPatch(diff) {
		if (!diff) return;
		diff.push({
			value: "",
			lines: []
		});
		function contextLines(lines) {
			return lines.map(function(entry) {
				return " " + entry;
			});
		}
		const hunks = [];
		let oldRangeStart = 0, newRangeStart = 0, curRange = [], oldLine = 1, newLine = 1;
		for (let i = 0; i < diff.length; i++) {
			const current = diff[i], lines = current.lines || splitLines(current.value);
			current.lines = lines;
			if (current.added || current.removed) {
				if (!oldRangeStart) {
					const prev = diff[i - 1];
					oldRangeStart = oldLine;
					newRangeStart = newLine;
					if (prev) {
						curRange = context > 0 ? contextLines(prev.lines.slice(-context)) : [];
						oldRangeStart -= curRange.length;
						newRangeStart -= curRange.length;
					}
				}
				for (const line of lines) curRange.push((current.added ? "+" : "-") + line);
				if (current.added) newLine += lines.length;
				else oldLine += lines.length;
			} else {
				if (oldRangeStart) {
					if (lines.length <= context * 2 && i < diff.length - 2) for (const line of contextLines(lines)) curRange.push(line);
					else {
						const contextSize = Math.min(lines.length, context);
						for (const line of contextLines(lines.slice(0, contextSize))) curRange.push(line);
						const hunk = {
							oldStart: oldRangeStart,
							oldLines: oldLine - oldRangeStart + contextSize,
							newStart: newRangeStart,
							newLines: newLine - newRangeStart + contextSize,
							lines: curRange
						};
						hunks.push(hunk);
						oldRangeStart = 0;
						newRangeStart = 0;
						curRange = [];
					}
				}
				oldLine += lines.length;
				newLine += lines.length;
			}
		}
		for (const hunk of hunks) for (let i = 0; i < hunk.lines.length; i++) if (hunk.lines[i].endsWith("\n")) hunk.lines[i] = hunk.lines[i].slice(0, -1);
		else {
			hunk.lines.splice(i + 1, 0, "\\ No newline at end of file");
			i++;
		}
		return {
			oldFileName,
			newFileName,
			oldHeader,
			newHeader,
			hunks
		};
	}
}
/**
* creates a unified diff patch.
* @param patch either a single structured patch object (as returned by `structuredPatch`) or an array of them (as returned by `parsePatch`)
*/
function formatPatch(patch, headerOptions) {
	if (!headerOptions) headerOptions = INCLUDE_HEADERS;
	if (Array.isArray(patch)) {
		if (patch.length > 1 && !headerOptions.includeFileHeaders) throw new Error("Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)");
		return patch.map((p) => formatPatch(p, headerOptions)).join("\n");
	}
	const ret = [];
	if (headerOptions.includeIndex && patch.oldFileName == patch.newFileName) ret.push("Index: " + patch.oldFileName);
	if (headerOptions.includeUnderline) ret.push("===================================================================");
	if (headerOptions.includeFileHeaders) {
		ret.push("--- " + patch.oldFileName + (typeof patch.oldHeader === "undefined" ? "" : "	" + patch.oldHeader));
		ret.push("+++ " + patch.newFileName + (typeof patch.newHeader === "undefined" ? "" : "	" + patch.newHeader));
	}
	for (let i = 0; i < patch.hunks.length; i++) {
		const hunk = patch.hunks[i];
		if (hunk.oldLines === 0) hunk.oldStart -= 1;
		if (hunk.newLines === 0) hunk.newStart -= 1;
		ret.push("@@ -" + hunk.oldStart + "," + hunk.oldLines + " +" + hunk.newStart + "," + hunk.newLines + " @@");
		for (const line of hunk.lines) ret.push(line);
	}
	return ret.join("\n") + "\n";
}
function createTwoFilesPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
	if (typeof options === "function") options = { callback: options };
	if (!(options === null || options === void 0 ? void 0 : options.callback)) {
		const patchObj = structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options);
		if (!patchObj) return;
		return formatPatch(patchObj, options === null || options === void 0 ? void 0 : options.headerOptions);
	} else {
		const { callback } = options;
		structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, Object.assign(Object.assign({}, options), { callback: (patchObj) => {
			if (!patchObj) callback(void 0);
			else callback(formatPatch(patchObj, options.headerOptions));
		} }));
	}
}
/**
* Split `text` into an array of lines, including the trailing newline character (where present)
*/
function splitLines(text) {
	const hasTrailingNl = text.endsWith("\n");
	const result = text.split("\n").map((line) => line + "\n");
	if (hasTrailingNl) result.pop();
	else result.push(result.pop().slice(0, -1));
	return result;
}
var INCLUDE_HEADERS;
function init_create() {
	return (init_create = __esmMin((() => {
		init_line();
		INCLUDE_HEADERS = {
			includeIndex: true,
			includeUnderline: true,
			includeFileHeaders: true
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/diff@8.0.4/node_modules/diff/libesm/index.js
function init_libesm() {
	return (init_libesm = __esmMin((() => {
		init_base();
		init_character();
		init_word();
		init_line();
		init_sentence();
		init_css();
		init_json();
		init_array();
		init_create();
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/react-element-to-jsx-string.js
var import___vite_browser_external$97, r, react_element_to_jsx_string_default;
function init_react_element_to_jsx_string() {
	return (init_react_element_to_jsx_string = __esmMin((() => {
		import___vite_browser_external$97 = require___vite_browser_external();
		r = (0, import___vite_browser_external$97.createRequire)(import.meta.url)("react-element-to-jsx-string");
		react_element_to_jsx_string_default = r.default;
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/styles.js
var bufToAscii, pretty, js$1, tight, styles;
function init_styles() {
	return (init_styles = __esmMin((() => {
		init_react_element_to_jsx_string();
		bufToAscii = (buf) => buf.map((c) => c <= 32 || c >= 127 ? ".".charCodeAt(0) : c).toString();
		pretty = {
			fn: (fn, cls) => {
				const name = fn.name;
				const args = fn.toString?.().split("{")[0]?.split("=>")[0]?.replace(/[\n\r\s\t]+/g, "").replace(/^[^\(]*\( */, "").replace(/ *\).*/g, "").split(",").join(", ").trim();
				return `${cls} ${name || ""}(${args})`;
			},
			setEmpty: (cls) => `${cls} \{\}`,
			setHead: (cls) => `${cls} \{\n`,
			setTail: (indent) => `${indent}}`,
			setEntrySep: () => ",\n",
			mapEmpty: (cls) => `${cls} \{\}`,
			mapHead: (cls) => `${cls} \{\n`,
			mapTail: (indent) => `${indent}}`,
			mapKeyStart: () => "",
			mapKeyValSep: () => " => ",
			mapEntrySep: () => ",\n",
			circular: (node) => `<*ref_${node.id}>`,
			nodeId: (id) => `&ref_${id} `,
			errorEmpty: (er) => !(er instanceof Error) ? `${er.name || "(no name)"}: ${er.message || "(no message)"}` : `${er.toString()}`,
			errorHead: (er, cls) => {
				return cls === "AssertionError" && er.generatedMessage ? er.name + " {\n" : !(er instanceof Error) ? `${er.name || "(no name)"}: ${er.message || "(no message)"} \{\n` : `${er.toString()} \{\n`;
			},
			errorTail: (indent) => `${indent}}`,
			pojoEmpty: (cls) => `${cls} \{\}`,
			pojoHead: (cls) => `${cls} \{\n`,
			pojoTail: (indent) => `${indent}}`,
			pojoKeyValSep: () => ": ",
			pojoEntrySep: () => ",\n",
			arrayEmpty: (cls) => `${cls} []`,
			arrayHead: (cls) => `${cls} [\n`,
			arrayTail: (indent) => `${indent}]`,
			arrayEntrySep: () => ",\n",
			bufferChunkSize: 32,
			bufferEmpty: () => "Buffer <>",
			bufferStart: () => "Buffer <",
			bufferBody: (buf) => buf.toString("hex").replace(/(....)/g, "$1 ").trim(),
			bufferEnd: (buf) => "  " + bufToAscii(buf) + ">",
			bufferHead: () => "Buffer <\n",
			bufferKey: (i) => (i + 65536).toString(16).slice(-4),
			bufferLine: (buf, chunkSize) => {
				const hex = buf.toString("hex").replace(/(....)/g, "$1 ").trim();
				const l = Math.ceil(chunkSize * 2 * 1.25);
				return hex + " ".repeat(l - hex.length + 1) + bufToAscii(buf);
			},
			bufferLineSep: () => "\n",
			bufferTail: (indent) => `\n${indent}>`,
			bufferKeySep: () => ": ",
			reactElement: (el) => react_element_to_jsx_string_default(el, {
				showDefaultProps: true,
				showFunctions: true,
				useBooleanShorthandSyntax: true,
				sortProps: true,
				useFragmentShortSyntax: true
			}),
			stringEmpty: () => "\"\"",
			stringOneLine: (str) => JSON.stringify(str),
			stringHead: () => "String(\n",
			stringLineSep: () => "\n",
			stringLine: (str) => JSON.stringify(str.replace(/\n$/, "")).slice(1, -1).replace(/\\"/g, "\""),
			stringTail: (indent) => `\n${indent})`,
			symbol: (method, key) => `${method}(${key})`,
			diffable: true,
			start: (indent, key, sep) => `${indent}${key}${sep}`
		};
		js$1 = {
			fn: (fn, _) => fn.toString(),
			setEmpty: (cls) => `new ${cls}()`,
			setHead: (cls) => `new ${cls}([\n`,
			setTail: (indent) => `${indent}])`,
			setEntrySep: () => ",\n",
			mapEmpty: (cls) => `new ${cls}()`,
			mapHead: (cls) => `new ${cls}([\n`,
			mapTail: (indent) => `${indent}])`,
			mapKeyStart: () => "[",
			mapKeyValSep: () => ", ",
			mapEntrySep: () => "],\n",
			circular: (node) => `*ref_${node.id}`,
			nodeId: (id) => `&ref_${id} `,
			errorEmpty: (er, cls) => `new ${cls}(${er.message ? JSON.stringify(er.message) : ""})`,
			errorHead: (er, cls) => `Object.assign(new ${cls}(${er.message ? JSON.stringify(er.message) : ""}), {\n`,
			errorTail: (indent) => `${indent}})`,
			pojoEmpty: (_) => "{}",
			pojoHead: (_) => `\{\n`,
			pojoTail: (indent) => `${indent}}`,
			pojoKeyValSep: () => ": ",
			pojoEntrySep: () => ",\n",
			arrayEmpty: (_) => `[]`,
			arrayHead: (_) => `[\n`,
			arrayTail: (indent) => `${indent}]`,
			arrayEntrySep: () => ",\n",
			bufferChunkSize: 32,
			bufferEmpty: () => "Buffer.alloc(0)",
			bufferStart: () => "Buffer.from(\"",
			bufferBody: (buf) => buf.toString("hex"),
			bufferEnd: (buf) => "\", \"hex\") /* " + bufToAscii(buf) + " */",
			bufferHead: () => "Buffer.from(\n",
			bufferKey: () => "",
			bufferLine: (buf, chunkSize) => JSON.stringify(buf.toString("hex")) + " ".repeat((chunkSize + 1) * 2 - buf.length * 2) + "/* " + bufToAscii(buf) + " */",
			bufferTail: (indent) => `\n${indent}, "hex")`,
			bufferLineSep: () => " +\n",
			bufferKeySep: () => "",
			stringEmpty: () => "\"\"",
			stringLineSep: () => " +\n",
			stringLine: (str) => JSON.stringify(str),
			stringOneLine: (str) => JSON.stringify(str),
			stringHead: () => "String(\n",
			stringTail: (indent) => `\n${indent})`,
			symbol: (method, key) => `${method}(${JSON.stringify(key)})`,
			diffable: true,
			start: (indent, key, sep) => `${indent}${key}${sep}`
		};
		tight = {
			fn: (fn, _) => fn.toString(),
			setEmpty: (cls) => `new ${cls}()`,
			setHead: (cls) => `new ${cls}([`,
			setTail: (_) => "])",
			setEntrySep: () => ",",
			mapEmpty: (cls) => `new ${cls}()`,
			mapHead: (cls) => `new ${cls}([`,
			mapTail: (_) => "])",
			mapKeyStart: () => "[",
			mapKeyValSep: () => ",",
			mapEntrySep: () => "],",
			circular: (node) => `*${node.id}`,
			nodeId: (id) => `&${id} `,
			errorEmpty: (er, cls) => `new ${cls}(${JSON.stringify(er.message)})`,
			errorHead: (er, cls) => `Object.assign(new ${cls}(${er.message ? JSON.stringify(er.message) : ""}), {`,
			errorTail: (_) => "})",
			pojoEmpty: (_) => "{}",
			pojoHead: (_) => `\{`,
			pojoTail: (_) => "}",
			pojoKeyValSep: () => ":",
			pojoEntrySep: () => ",",
			arrayEmpty: (_) => `[]`,
			arrayHead: (_) => `[`,
			arrayTail: () => "]",
			arrayEntrySep: () => ",",
			bufferChunkSize: Infinity,
			bufferEmpty: () => "Buffer.alloc(0)",
			bufferStart: () => "Buffer.from(\"",
			bufferBody: (buf) => buf.toString("base64"),
			bufferEnd: () => "\",\"base64\")",
			stringEmpty: () => "\"\"",
			stringLineSep: () => "+",
			stringLine: (str) => JSON.stringify(str),
			stringOneLine: (str) => JSON.stringify(str),
			stringHead: () => "",
			stringTail: (_) => "",
			symbol: (method, key) => `${method}(${JSON.stringify(key)})`,
			bufferHead: js$1.bufferHead,
			bufferKey: js$1.bufferKey,
			bufferLine: js$1.bufferLine,
			bufferLineSep: js$1.bufferLineSep,
			bufferTail: js$1.bufferTail,
			bufferKeySep: js$1.bufferKeySep,
			diffable: false,
			start: (_indent, key, sep) => `${key}${sep}`
		};
		styles = {
			pretty,
			js: js$1,
			tight
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/format.js
var arrayFrom$1, toString, objToString, Format;
function init_format() {
	return (init_format = __esmMin((() => {
		init_styles();
		arrayFrom$1 = (obj) => {
			try {
				return Array.from(obj);
			} catch (_) {
				return null;
			}
		};
		({toString} = Object.prototype);
		objToString = (obj) => toString.call(obj);
		Format = class Format {
			options;
			parent;
			memo;
			sort;
			id;
			idCounter;
			idMap;
			style;
			bufferChunkSize;
			key;
			isKey;
			level;
			indent;
			match;
			object;
			expect;
			constructor(obj, options = {}) {
				this.options = options;
				options.reactString = options.reactString !== false;
				this.parent = options.parent || null;
				this.memo = null;
				this.sort = !!options.sort;
				if (typeof options.seen === "function") this.seen = options.seen;
				this.id = null;
				this.idCounter = 0;
				this.idMap = this.parent ? this.parent.idMap : /* @__PURE__ */ new Map();
				const style = this.parent ? this.parent.style : styles[options.style || "pretty"];
				if (!style) throw new TypeError(`unknown style: ${options.style}`);
				this.style = style;
				this.bufferChunkSize = this.style.bufferChunkSize === Infinity ? Infinity : options.bufferChunkSize || this.style.bufferChunkSize;
				this.key = options.key;
				this.isKey = !!options.isKey;
				if (this.isKey && !(this.parent && this.parent.isMap())) throw new Error("isKey should only be set for Map keys");
				this.level = this.parent ? this.parent.level + 1 : 0;
				this.indent = this.parent ? this.parent.indent : typeof options.indent === "string" ? options.indent : "  ";
				this.match = true;
				this.object = obj;
				this.expect = obj;
			}
			incId() {
				return this.parent ? this.parent.incId() : this.idCounter += 1;
			}
			getId() {
				if (this.id) return this.id;
				const fromMap = this.idMap.get(this.object);
				if (fromMap) return this.id = fromMap;
				const id = this.incId();
				this.idMap.set(this.object, id);
				return this.id = id;
			}
			seen(_) {
				if (!this.object || typeof this.object !== "object") return false;
				for (let p = this.parent; p; p = p.parent) if (p.object === this.object) {
					p.id = p.id || p.getId();
					return p;
				}
				return false;
			}
			child(obj, options, cls) {
				return new (cls || this.constructor)(obj, {
					...this.options,
					isKey: false,
					provisional: false,
					...options,
					parent: this
				});
			}
			isError() {
				return this.object instanceof Error;
			}
			isArguments() {
				return objToString(this.object) === "[object Arguments]";
			}
			isArray() {
				return Array.isArray(this.object) || this.isArguments() || this.isIterable();
			}
			isReactElement(element = this.object) {
				return !!this.options.reactString && !!this.style.reactElement && !!element && typeof element === "object" && typeof element.$$typeof === "symbol" && !!Symbol.keyFor(element.$$typeof)?.startsWith("react.") && this.isReactElementChildren(element.props?.children);
			}
			isReactElementChildren(children) {
				return !children || typeof children === "string" ? true : typeof children === "object" ? children instanceof Set || Array.isArray(children) ? ![...children].some((c) => !this.isReactElementChildren(c)) : Format.prototype.isReactElement.call(this, children) : false;
			}
			isIterable() {
				return this.object && typeof this.object === "object" && !this.isSet() && !this.isMap() && !this.isStream() && typeof this.object[Symbol.iterator] === "function";
			}
			isKeyless() {
				return !this.parent || this.parent.isSet() || this.parent.isArray() || this.parent.isString() || this.isKey;
			}
			isStream() {
				const s = this.object;
				return !!s && typeof s === "object" && (typeof s.pipe === "function" || typeof s.pipeTo === "function" || typeof s.write === "function" && typeof s.end === "function");
			}
			isMap() {
				return this.object instanceof Map;
			}
			isSet() {
				return this.object instanceof Set;
			}
			isBuffer() {
				return Buffer.isBuffer(this.object);
			}
			isString() {
				return typeof this.object === "string";
			}
			getClass() {
				const ts = objToString(this.object).slice(8, -1);
				return this.object.constructor !== Object && this.object.constructor && this.object.constructor.name && this.object.constructor.name !== ts ? this.object.constructor.name : !Object.getPrototypeOf(this.object) ? "Null Object" : ts;
			}
			get objectAsArray() {
				const value = Array.isArray(this.object) ? this.object : this.isArray() ? arrayFrom$1(this.object) : null;
				if (value === null) this.isArray = () => false;
				Object.defineProperty(this, "objectAsArray", {
					value,
					configurable: true
				});
				return value;
			}
			print() {
				if (this.memo !== null) return this.memo;
				this.memo = "";
				const seen = this.seen(this.object);
				if (seen) this.printCircular(seen);
				else this.printValue();
				this.printStart();
				this.printEnd();
				/* c8 ignore start */
				if (typeof this.memo !== "string") throw new Error("failed to build memo string in print() method");
				/* c8 ignore stop */
				return this.memo;
			}
			printValue() {
				switch (typeof this.object) {
					case "undefined":
						this.printUndefined();
						break;
					case "object":
						if (!this.object) this.printNull();
						else if (this.object instanceof RegExp) this.printRegExp();
						else if (this.object instanceof Date) this.printDate();
						else this.printCollection();
						break;
					case "symbol":
						this.printSymbol();
						break;
					case "bigint":
						this.printBigInt();
						break;
					case "string":
						this.printString();
						break;
					case "boolean":
						this.printBoolean();
						break;
					case "number":
						this.printNumber();
						break;
					case "function": this.printFn();
				}
			}
			printReactElement() {
				/* c8 ignore start */
				if (!this.style.reactElement) return this.printPojo();
				/* c8 ignore stop */
				const indent = this.indentLevel();
				this.memo += this.style.reactElement(this.object).trim().split("\n").join("\n" + indent);
			}
			printDate() {
				this.memo += this.object.toISOString();
			}
			printRegExp() {
				this.memo += this.object.toString();
			}
			printUndefined() {
				this.memo += "undefined";
			}
			printNull() {
				this.memo += "null";
			}
			#printSymbol(sym) {
				const keyFor = Symbol.keyFor(sym);
				const s = String(sym);
				const key = s.substring(7, s.length - 1);
				if (s.startsWith("Symbol(Symbol.")) {
					const symKey = key.substring(7, s.length - 1);
					if (symKey && Symbol[symKey] === sym) return `Symbol.${symKey}`;
				}
				return this.style.symbol(keyFor ? "Symbol.for" : "Symbol", key);
			}
			printSymbol() {
				this.memo += this.#printSymbol(this.object);
			}
			printBigInt() {
				this.memo += this.object.toString() + "n";
			}
			printBoolean() {
				this.memo += JSON.stringify(this.object);
			}
			printNumber() {
				this.memo += isFinite(this.object) ? JSON.stringify(this.object) : String(this.object);
			}
			printStart() {
				if (!this.parent) {
					this.memo = this.nodeId() + this.memo;
					return;
				}
				const indent = this.isKey ? "" : this.indentLevel();
				const key = this.isKeyless() ? "" : this.getKey();
				const sep = !key ? "" : this.parent && this.parent.isMap() ? this.style.mapKeyValSep() : this.style.pojoKeyValSep();
				this.memo = this.style.start(indent, key, sep) + this.nodeId() + this.memo;
			}
			printEnd() {
				if (!this.parent) return;
				this.memo += this.isKey || !this.parent ? "" : this.parent.isMap() ? this.style.mapEntrySep() : this.parent.isBuffer() ? "" : this.parent.isArray() ? this.style.arrayEntrySep() : this.parent.isSet() ? this.style.setEntrySep() : this.parent.isString() ? "" : this.style.pojoEntrySep();
			}
			getKey() {
				return this.parent && this.parent.isMap() ? this.style.mapKeyStart() + this.parent.child(this.key, { isKey: true }, Format).print() : typeof this.key === "string" ? JSON.stringify(this.key) : `[${this.#printSymbol(this.key)}]`;
			}
			printCircular(seen) {
				this.memo += this.style.circular(seen);
			}
			indentLevel(n = 0) {
				return this.indent.repeat(this.level + n);
			}
			printCollection() {
				return this.isError() ? this.printError() : this.isSet() ? this.printSet() : this.isMap() ? this.printMap() : this.isBuffer() ? this.printBuffer() : this.isArray() && this.objectAsArray ? this.printArray() : this.isReactElement() ? this.printReactElement() : this.printPojo();
			}
			nodeId() {
				return this.id ? this.style.nodeId(this.id) : "";
			}
			printBuffer() {
				if (this.parent && this.parent.isBuffer()) this.memo += this.style.bufferKey(this.key) + this.style.bufferKeySep() + this.style.bufferLine(this.object, this.bufferChunkSize);
				else if (this.object.length === 0) this.memo += this.style.bufferEmpty();
				else if (this.bufferIsShort()) this.memo += this.style.bufferStart() + this.style.bufferBody(this.object) + this.style.bufferEnd(this.object);
				else {
					this.printBufferHead();
					this.printBufferBody();
					this.printBufferTail();
				}
			}
			bufferIsShort() {
				return this.object.length < this.bufferChunkSize + 5;
			}
			printBufferHead() {
				this.memo += this.style.bufferHead();
			}
			printBufferBody() {
				const c = this.bufferChunkSize;
				let i = 0;
				for (; i < this.object.length - c; i += c) this.printBufferLine(i, this.object.slice(i, i + c));
				this.printBufferLastLine(i, this.object.slice(i, i + c));
			}
			printBufferLine(key, val) {
				this.printBufferLastLine(key, val);
				this.memo += this.style.bufferLineSep();
			}
			printBufferLastLine(key, val) {
				const child = this.child(val, { key });
				child.print();
				this.memo += child.memo;
			}
			printBufferTail() {
				this.memo += this.style.bufferTail(this.indentLevel());
			}
			printSet() {
				if (this.setIsEmpty()) this.printSetEmpty();
				else {
					this.printSetHead();
					this.printSetBody();
					this.printSetTail();
				}
			}
			setIsEmpty() {
				return this.object.size === 0;
			}
			printSetEmpty() {
				this.memo += this.style.setEmpty(this.getClass());
			}
			printSetHead() {
				this.memo += this.style.setHead(this.getClass());
			}
			printSetBody() {
				for (const val of this.object) this.printSetEntry(val);
			}
			printSetTail() {
				this.memo += this.style.setTail(this.indentLevel());
			}
			printSetEntry(val) {
				const child = this.child(val, { key: val });
				child.print();
				this.memo += child.memo;
			}
			printMap() {
				if (this.mapIsEmpty()) this.printMapEmpty();
				else {
					this.printMapHead();
					this.printMapBody();
					this.printMapTail();
				}
			}
			mapIsEmpty() {
				return this.object.size === 0;
			}
			printMapEmpty() {
				this.memo += this.style.mapEmpty(this.getClass());
			}
			printMapHead() {
				this.memo += this.style.mapHead(this.getClass());
			}
			getMapEntries(obj = this.object) {
				/* c8 ignore start */
				if (!(obj instanceof Map)) throw new TypeError("cannot get map entries for non-Map object");
				/* c8 ignore stop */
				return [...obj.entries()];
			}
			printMapBody() {
				for (const [key, val] of this.getMapEntries()) this.printMapEntry(key, val);
			}
			printMapTail() {
				this.memo += this.style.mapTail(this.indentLevel());
			}
			printMapEntry(key, val) {
				const child = this.child(val, { key });
				child.print();
				this.memo += child.memo;
			}
			printFn() {
				this.memo += this.style.fn(this.object, this.getClass());
			}
			printString() {
				if (this.parent && this.parent.isString()) this.memo = this.style.stringLine(this.object);
				else if (this.stringIsEmpty()) this.printStringEmpty();
				else if (this.stringIsOneLine()) return this.printStringOneLine();
				else {
					this.printStringHead();
					this.printStringBody();
					this.printStringTail();
				}
			}
			stringIsEmpty() {
				return this.object.length === 0;
			}
			printStringEmpty() {
				this.memo += this.style.stringEmpty();
			}
			stringIsOneLine() {
				return /^[^\n]*\n?$/.test(this.object);
			}
			printStringOneLine() {
				this.memo += this.style.stringOneLine(this.object);
			}
			printStringHead() {
				this.memo += this.style.stringHead();
			}
			printStringBody() {
				const lines = this.object.split("\n");
				const lastLine = lines.pop();
				for (let i = 0; i < lines.length; i++) {
					const line = lines[i];
					this.printStringLine(i, line + "\n");
				}
				this.printStringLastLine(lines.length, lastLine + "\n");
			}
			printStringLine(key, val) {
				this.printStringLastLine(key, val);
				this.memo += this.style.stringLineSep();
			}
			printStringLastLine(key, val) {
				const child = this.child(val, { key });
				child.print();
				this.memo += child.memo;
			}
			printStringTail() {
				this.memo += this.style.stringTail(this.indentLevel());
			}
			printArray() {
				if (this.arrayIsEmpty()) this.printArrayEmpty();
				else {
					this.printArrayHead();
					this.printArrayBody();
					this.printArrayTail();
				}
			}
			arrayIsEmpty() {
				const a = this.objectAsArray;
				return !!a && a.length === 0;
			}
			printArrayEmpty() {
				this.memo += this.style.arrayEmpty(this.getClass());
			}
			printArrayHead() {
				this.memo += this.style.arrayHead(this.getClass());
			}
			printArrayBody() {
				if (this.objectAsArray) this.objectAsArray.forEach((val, key) => this.printArrayEntry(key, val));
			}
			printArrayTail() {
				this.memo += this.style.arrayTail(this.indentLevel());
			}
			printArrayEntry(key, val) {
				const child = this.child(val, { key });
				child.print();
				this.memo += child.memo;
			}
			printError() {
				if (this.errorIsEmpty()) this.printErrorEmpty();
				else {
					this.printErrorHead();
					this.printErrorBody();
					this.printErrorTail();
				}
			}
			errorIsEmpty() {
				return this.pojoIsEmpty();
			}
			printErrorEmpty() {
				this.memo += this.style.errorEmpty(this.object, this.getClass());
			}
			printErrorHead() {
				this.memo += this.style.errorHead(this.object, this.getClass());
			}
			printErrorTail() {
				this.memo += this.style.errorTail(this.indentLevel());
			}
			printErrorBody() {
				this.printPojoBody();
			}
			#getPojoKeys(obj, symbols = false) {
				if (!symbols) return Object.keys(obj);
				return Object.getOwnPropertySymbols(obj).filter((k) => Object.getOwnPropertyDescriptor(obj, k)?.enumerable);
			}
			getPojoKeys(obj = this.object) {
				const keys = [];
				if (obj instanceof Error) for (const prop of ["errors", "cause"]) {
					const desc = Object.getOwnPropertyDescriptor(obj, prop);
					if (desc && !desc.enumerable) keys.push(prop);
				}
				if (this.options.includeEnumerable) {
					for (const i in obj) keys.push(i);
					for (let p = obj; p; p = Object.getPrototypeOf(p)) keys.push(...this.#getPojoKeys(p, true));
					return keys;
				}
				keys.push(...this.#getPojoKeys(obj).concat(this.#getPojoKeys(obj, true)));
				if (!this.options.includeGetters) return keys;
				const own = new Set(keys);
				const proto = Object.getPrototypeOf(obj);
				if (proto) {
					const desc = Object.getOwnPropertyDescriptors(proto);
					for (const [name, prop] of Object.entries(desc)) if (prop.enumerable && typeof prop.get === "function") own.add(name);
				}
				return Array.from(own);
			}
			printPojo() {
				if (this.pojoIsEmpty()) this.printPojoEmpty();
				else {
					this.printPojoHead();
					this.printPojoBody();
					this.printPojoTail();
				}
			}
			pojoIsEmpty(obj = this.object) {
				return this.getPojoKeys(obj).length === 0;
			}
			printPojoEmpty() {
				this.memo += this.style.pojoEmpty(this.getClass());
			}
			printPojoHead() {
				/* c8 ignore start */
				if (this.memo === null) throw new Error("pojo head while memo is null");
				/* c8 ignore stop */
				this.memo += this.style.pojoHead(this.getClass());
			}
			printPojoBody() {
				const ent = this.getPojoEntries(this.object);
				for (const [key, val] of ent) this.printPojoEntry(key, val);
			}
			getPojoEntries(obj) {
				const ent = this.getPojoKeys(obj).map((k) => {
					try {
						return [k, obj[k]];
					} catch {
						return [k, void 0];
					}
				});
				return this.sort ? ent.sort((a, b) => String(a[0]).localeCompare(String(b[0]), "en")) : ent;
			}
			printPojoTail() {
				this.memo += this.style.pojoTail(this.indentLevel());
			}
			printPojoEntry(key, val) {
				const child = this.child(val, { key });
				child.print();
				this.memo += child.memo;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/same.js
var arrayFrom, hasOwnProperty$1, defineProperty, Same;
function init_same() {
	return (init_same = __esmMin((() => {
		init_libesm();
		init_format();
		arrayFrom = (obj) => {
			try {
				return Array.from(obj);
			} catch (_) {
				return null;
			}
		};
		({hasOwnProperty: hasOwnProperty$1} = Object.prototype);
		({defineProperty} = Object);
		Same = class extends Format {
			provisional;
			expect;
			parent;
			simple = null;
			match = true;
			diffContext = 10;
			memoDiff = null;
			memoExpect = null;
			constructor(obj, options) {
				if (!options || typeof options !== "object") throw new TypeError("must supply options object");
				if (!("expect" in options)) throw new TypeError("must supply expected value");
				super(obj, options);
				this.parent = options.parent || null;
				this.expect = options.expect;
				if (!this.style.diffable) throw new Error(`"${options.style}" style not appropriate for diffs`);
				if (options.diffContext) this.diffContext = options.diffContext;
				this.provisional = !!options.provisional;
				this.simpleMatch();
			}
			simpleMatch() {
				this.simple = this.test();
				if (this.seen() !== this.seenExpect()) this.simple = false;
				if (!this.simple) this.unmatch();
			}
			test() {
				const a = this.object;
				const b = this.expect;
				const so = this.options;
				return so.notFound ? !!so.expectNotFound : so.expectNotFound ? a === void 0 : typeof a === "function" && typeof b === "function" ? a === b || a.name === b.name && a.toString() === b.toString() : typeof a === "symbol" || typeof b === "symbol" ? typeof a === typeof b && a.toString() === b.toString() : typeof a !== "object" && typeof b !== "object" && a == b ? true : a === b ? true : a instanceof Date && b instanceof Date ? a.getTime() === b.getTime() : typeof a?.valueOf === "function" && typeof b?.valueOf === "function" && a.valueOf() === b.valueOf() ? true : typeof a?.valueOf === "function" && a.valueOf() === b ? true : typeof b?.valueOf === "function" && b.valueOf() === a ? true : a === null || b === null ? a == b : a !== a ? b !== b : typeof a !== "object" || typeof b !== "object" ? false : !this.isError() && b instanceof Error ? false : this.isError() && (b.message && b.message !== a.message || b.name && b.name !== a.name) ? false : this.isSet() && !new Format(b).isSet() ? false : this.isMap() && !new Format(b).isMap() ? false : this.isArray() && !new Format(b).isArray() ? false : Buffer.isBuffer(a) && Buffer.isBuffer(b) ? a.equals(b) : a instanceof RegExp && b instanceof RegExp ? this.regexpSame(a, b) : "COMPLEX";
			}
			regexpSame(a, b) {
				return a.source === b.source && a.flags === b.flags && a.lastIndex === b.lastIndex;
			}
			unmatch() {
				if (this.match) {
					this.match = false;
					if (!this.provisional) this.parent && this.parent.unmatch();
				}
			}
			simplePrint(obj, options = {}) {
				return new Format(obj, {
					...this.options,
					...options
				}).print();
			}
			simplePrintExpect(options = {}) {
				return new Format(this.expect, {
					...this.options,
					...options,
					seen: this.seenExpect
				}).print();
			}
			seenExpect() {
				if (!this.expect || typeof this.expect !== "object") return false;
				for (let p = this.parent; p; p = p.parent) if (p.expect === this.expect) {
					p.id = p.id || p.getId();
					return p;
				}
				return false;
			}
			print() {
				if (this.memo === null && this.memoExpect === null) {
					this.memo = "";
					this.memoExpect = "";
					if (!this.simple) {
						this.unmatch();
						this.memo += this.simplePrint(this.object);
						this.memoExpect += this.simplePrintExpect();
					} else {
						const seen = this.seen();
						const seenExpect = this.seenExpect();
						if (this.simple === true && seen === seenExpect) {
							this.memo = "";
							this.memoExpect = "";
						} else if (seen) this.printCircular(this.object);
						else this.printCollection();
					}
				}
				return this.diff();
			}
			printCircular(seen) {
				this.memo += this.style.circular(seen);
				const seenExpect = this.seenExpect();
				this.memoExpect = this.memoExpect || "";
				if (seenExpect) this.memoExpect += this.style.circular(seenExpect);
			}
			diff() {
				/* c8 ignore start */
				if (this.memoExpect === null || this.memo === null) throw new TypeError("called diff() prior to print()");
				/* c8 ignore stop */
				if (!this.parent && !this.match && this.memoExpect === this.memo) {
					const me1 = this.memoExpect;
					const m1 = this.memo;
					this.memoExpect = this.simplePrintExpect({ style: "js" });
					this.memo = this.simplePrint(this.object, { style: "js" });
					if (this.memo === this.memoExpect) {
						this.memoExpect = me1;
						this.memo = m1;
						this.memoExpect += "\n/* object identities differ */";
					}
				}
				if (this.parent || this.match || this.memoExpect === this.memo) return this.memoDiff = "";
				if (this.memoDiff !== null) return this.memoDiff;
				return this.memoDiff = createTwoFilesPatch("expected", "actual", this.memoExpect + "\n", this.memo + "\n", void 0, void 0, { context: this.diffContext }).replace(/^\=+\n/, "");
			}
			child(obj, options, cls) {
				const expectKey = hasOwnProperty$1.call(options, "expectKey") ? options.expectKey : options.key;
				return super.child(obj, {
					expect: this.childExpect(expectKey),
					...options
				}, cls);
			}
			childExpect(key) {
				return this.isSet() ? key : this.isMap() ? this.expect.get(key) : this.isArray() ? this.expectAsArray[key] : this.expect[key];
			}
			get expectAsArray() {
				const value = Array.isArray(this.expect) ? this.expect : new Format(this.expect).isArray() ? arrayFrom(this.expect) : /* c8 ignore start */ null;
				/* c8 ignore stop */
				defineProperty(this, "expectAsArray", { value });
				return value;
			}
			printStart() {
				if (!this.parent) {
					this.memo = this.nodeId() + this.memo;
					this.memoExpect = this.nodeId() + this.memoExpect;
					return;
				}
				/* c8 ignore start */
				const indent = this.isKey ? "" : this.indentLevel();
				/* c8 ignore stop */
				/* c8 ignore start */
				const key = this.isKeyless() ? "" : this.getKey();
				/* c8 ignore stop */
				const sep = !key ? "" : this.parent && this.parent.isMap() ? this.style.mapKeyValSep() : this.style.pojoKeyValSep();
				const start = this.style.start(indent, key, sep);
				this.memo = start + this.nodeId() + this.memo;
				this.memoExpect = start + this.nodeId() + this.memoExpect;
			}
			printEnd() {
				if (!this.parent || this.isKey) return;
				const end = this.parent.isMap() ? this.style.mapEntrySep() : this.parent.isArray() ? this.style.arrayEntrySep() : this.parent.isSet() ? this.style.setEntrySep() : this.parent.isBuffer() ? "" : this.parent.isString() ? "" : /* c8 ignore stop */ this.style.pojoEntrySep();
				this.memo += end;
				this.memoExpect += end;
			}
			isReactElement() {
				return super.isReactElement(this.object) && super.isReactElement(this.expect);
			}
			printReactElement() {
				const obj = this.simplePrint(this.object);
				const exp = this.simplePrintExpect();
				this.memo += obj;
				this.memoExpect += exp;
				if (obj === exp) return;
				const subDiff = new this.constructor(this.object, {
					...this.options,
					expect: this.expect,
					parent: this.parent || void 0,
					reactString: false
				});
				subDiff.print();
				if (!subDiff.match) this.unmatch();
				else {
					this.memo += obj;
					this.memoExpect += obj;
				}
			}
			printPojo() {
				if (!this.memo) this.memo = "";
				if (!this.memoExpect) this.memoExpect = "";
				if (this.pojoIsEmpty()) this.printPojoEmpty();
				else {
					this.printPojoBody();
					if (!this.match) {
						this.printPojoHead();
						this.printStart();
						this.printPojoTail();
						this.printEnd();
					}
				}
			}
			pojoIsEmpty() {
				return super.pojoIsEmpty() && this.pojoExpectIsEmpty();
			}
			pojoExpectIsEmpty() {
				return super.pojoIsEmpty(this.expect);
			}
			printPojoEmpty() {}
			getPojoKeys(obj = this.object) {
				const fromSuper = super.getPojoKeys(obj);
				if (obj === this.expect) return fromSuper;
				return [...new Set(fromSuper.concat(this.getPojoKeys(this.expect).filter((k) => k in obj)))];
			}
			printPojoHead() {
				const h = this.style.pojoHead(this.getClass());
				this.memo = h + this.memo;
				this.memoExpect = h + this.memoExpect;
			}
			printPojoTail() {
				const t = this.style.pojoTail(this.indentLevel());
				this.memo += t;
				this.memoExpect += t;
			}
			printPojoBody() {
				const objEnt = new Map(this.getPojoEntries(this.object));
				const expEnt = new Map(this.getPojoEntries(this.expect));
				for (const [key, val] of objEnt.entries()) this.printPojoEntry(key, val, false);
				for (const key of expEnt.keys()) {
					if (objEnt.has(key)) continue;
					this.printPojoEntry(key, void 0, true);
				}
			}
			printPojoEntry(key, val, notFound) {
				const expectNotFound = !hasOwnProperty$1.call(this.expect, key) && this.expect[key] === void 0;
				const child = this.child(val, {
					key,
					notFound,
					expectNotFound
				});
				child.print();
				if (!notFound) this.memo += child.memo;
				if (!expectNotFound) this.memoExpect += child.memoExpect;
			}
			printError() {
				if (this.errorIsEmpty()) return this.printErrorEmpty();
				else {
					this.printErrorBody();
					if (!this.match) {
						this.printErrorHead();
						this.printStart();
						this.printErrorTail();
						this.printEnd();
					}
				}
			}
			errorIsEmpty() {
				return super.errorIsEmpty() && this.expectErrorIsEmpty();
			}
			expectErrorIsEmpty() {
				return this.getPojoEntries(this.expect).filter(([k]) => k !== "name" && k !== "message").length === 0;
			}
			printErrorEmpty() {}
			printErrorHead() {
				const headObj = this.style.errorHead(this.object, this.getClass());
				this.memo = headObj + this.memo;
				const headExp = this.style.errorHead(this.expect, this.getClass());
				this.memoExpect = headExp + this.memoExpect;
			}
			printErrorTail() {
				const t = this.style.errorTail(this.indentLevel());
				this.memo += t;
				this.memoExpect += t;
			}
			printMap() {
				if (this.mapIsEmpty()) this.printMapEmpty();
				else {
					this.printMapBody();
					if (!this.match) {
						this.printMapHead();
						this.printStart();
						this.printMapTail();
						this.printEnd();
					}
				}
			}
			mapIsEmpty() {
				return super.mapIsEmpty() && this.mapExpectIsEmpty();
			}
			mapExpectIsEmpty() {
				return this.expect.size === 0;
			}
			printMapHead() {
				const h = this.style.mapHead(this.getClass());
				this.memo = h + this.memo;
				this.memoExpect = h + this.memoExpect;
			}
			printMapTail() {
				const t = this.style.mapTail(this.indentLevel());
				this.memo += t;
				this.memoExpect += t;
			}
			printMapBody() {
				const seen = /* @__PURE__ */ new Set();
				for (const [key, val] of this.object.entries()) if (this.expect.has(key)) {
					seen.add(key);
					this.printMapEntry(key, val);
					continue;
				}
				for (const [key, val] of this.object.entries()) {
					if (seen.has(key)) continue;
					let sawMatch = false;
					for (const expectKey of this.expect.keys()) {
						if (seen.has(expectKey)) continue;
						const s = this.child(key, {
							expect: expectKey,
							provisional: true
						});
						s.print();
						if (s.match) {
							sawMatch = true;
							seen.add(key);
							seen.add(expectKey);
							sawMatch = true;
							this.printMapEntry(key, val, expectKey);
							break;
						}
					}
					if (!sawMatch) {
						this.printMapEntryUnexpected(key, val);
						seen.add(key);
					}
				}
				for (const [key, val] of this.expect.entries()) {
					if (seen.has(key)) continue;
					this.printMapEntryNotFound(key, val);
				}
			}
			printMapEntry(key, val, expectKey = key) {
				const child = this.child(val, {
					key,
					expectKey
				});
				child.print();
				this.memo += child.memo;
				this.memoExpect += child.memoExpect;
			}
			printMapEntryNotFound(key, val) {
				this.unmatch();
				this.memoExpect += this.simplePrint(val, {
					parent: this,
					key,
					seen: this.seenExpect
				});
			}
			printMapEntryUnexpected(key, val) {
				this.unmatch();
				this.memo += this.simplePrint(val, {
					key,
					parent: this
				});
			}
			printArray() {
				if (this.arrayIsEmpty()) this.printArrayEmpty();
				else this.printArrayBody();
			}
			arrayIsEmpty() {
				return super.arrayIsEmpty() && this.arrayExpectIsEmpty();
			}
			arrayExpectIsEmpty() {
				const a = this.expectAsArray;
				return !!a && a.length === 0;
			}
			printArrayEmpty() {}
			printArrayBody() {
				const obj = this.objectAsArray;
				const exp = this.expectAsArray;
				if (exp && obj.length === exp.length) super.printArrayBody();
				else this.unmatch();
				if (!this.match) {
					this.memo += this.simplePrint(this.object);
					this.memoExpect = this.memoExpect || "";
					this.memoExpect += this.simplePrintExpect();
				}
			}
			printArrayEntry(key, val) {
				this.child(val, { key }).print();
			}
			printSet() {
				if (this.setIsEmpty()) this.printSetEmpty();
				else this.printSetBody();
			}
			setExpectIsEmpty() {
				return this.expect.size === 0;
			}
			setIsEmpty() {
				return super.setIsEmpty() && this.setExpectIsEmpty();
			}
			printSetBody() {
				if (this.expect.size !== this.object.size) {
					this.unmatch();
					this.memo += this.simplePrint(this.object);
					this.memoExpect = this.memoExpect || "";
					this.memoExpect += this.simplePrintExpect();
					return;
				}
				const seen = /* @__PURE__ */ new Set();
				for (const val of this.object) if (this.expect.has(val)) {
					seen.add(val);
					continue;
				}
				for (const val of this.object) {
					if (seen.has(val)) continue;
					let sawMatch = false;
					for (const exp of this.expect) {
						if (seen.has(exp)) continue;
						const s = this.child(val, {
							expect: exp,
							provisional: true
						});
						s.print();
						if (s.match) {
							sawMatch = true;
							seen.add(exp);
							break;
						}
					}
					if (!sawMatch) {
						this.unmatch();
						this.memo += this.simplePrint(this.object);
						this.memoExpect = this.memoExpect || "";
						this.memoExpect += this.simplePrintExpect();
						return;
					}
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/has.js
var Has;
function init_has() {
	return (init_has = __esmMin((() => {
		init_format();
		init_same();
		Has = class extends Same {
			simpleMatch() {
				this.simple = this.test();
				if (!this.simple) this.unmatch();
			}
			isArray() {
				return super.isArray() && new Format(this.expect).isArray();
			}
			getPojoEntries(obj) {
				if (obj !== this.object) return super.getPojoEntries(obj);
				const expKeys = this.getPojoKeys(this.expect);
				const expSet = new Set(expKeys);
				const objKeys = this.getPojoKeys(obj);
				const objSet = new Set(objKeys);
				for (const k of expKeys) if (!objSet.has(k) && this.expect[k] == void 0) objKeys.push(k);
				const ent = objKeys.filter((k) => expSet.has(k)).map((k) => [k, obj[k]]);
				return this.sort ? ent.sort((a, b) => String(a[0]).localeCompare(String(b[0]), "en")) : ent;
			}
			printMapEntryUnexpected(_key, _val) {}
			get objectAsArray() {
				const arr = super.objectAsArray;
				if (arr) {
					const exp = super.expectAsArray;
					if (exp && exp.length < arr.length) {
						const value = arr.slice(0, exp.length);
						Object.defineProperty(this, "objectAsArray", {
							value,
							configurable: true
						});
						return value;
					}
				}
				const value = arr;
				Object.defineProperty(this, "objectAsArray", {
					value,
					configurable: true
				});
				return value;
			}
			printErrorBody() {
				super.printErrorBody();
				const expKeys = new Set(this.getPojoKeys(this.expect));
				if (expKeys.has("name") && this.expect.name) this.printPojoEntry("name", this.object.name);
				if (expKeys.has("message") && this.expect.message) this.printPojoEntry("message", this.object.message);
			}
			printSetBody() {
				if (this.expect.size > this.object.size) {
					this.unmatch();
					this.memo += this.simplePrint(this.object);
					this.memoExpect += this.simplePrint(this.expect);
					return;
				}
				const seen = /* @__PURE__ */ new Set();
				for (const val of this.expect) if (this.object.has(val)) {
					seen.add(val);
					continue;
				}
				for (const exp of this.expect) {
					if (seen.has(exp)) continue;
					let sawMatch = false;
					for (const val of this.object) {
						if (seen.has(val)) continue;
						const s = this.child(val, {
							expect: exp,
							provisional: true
						});
						s.print();
						if (s.match) {
							sawMatch = true;
							seen.add(val);
							break;
						}
					}
					if (!sawMatch) {
						this.unmatch();
						this.memo += this.simplePrint(this.object);
						this.memoExpect += this.simplePrint(this.expect);
						return;
					}
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/strict.js
var Strict;
function init_strict() {
	return (init_strict = __esmMin((() => {
		init_format();
		init_same();
		Strict = class extends Same {
			test() {
				const a = this.object;
				const b = this.expect;
				const st = super.test();
				return st === false ? false : this.options.notFound !== this.options.expectNotFound ? false : a === b ? true : a !== a ? b !== b : typeof a !== "object" || typeof b !== "object" ? false : Buffer.isBuffer(a) && Buffer.isBuffer(b) ? st : a instanceof Date && b instanceof Date ? st : a instanceof RegExp && b instanceof RegExp ? st : this.isArguments() && !new Format(b).isArguments() ? false : a.constructor !== b.constructor && !(Array.isArray(b) && Array.isArray(b) && a.constructor.name === b.constructor.name) ? false : "COMPLEX";
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/has-strict.js
var HasStrict;
function init_has_strict() {
	return (init_has_strict = __esmMin((() => {
		init_has();
		init_strict();
		HasStrict = class extends Has {
			test() {
				const a = this.object;
				const b = this.expect;
				if (a && b && typeof a === "object" && typeof b === "object" && Array.isArray(a) === Array.isArray(b)) return super.test();
				else return Strict.prototype.test.call(this);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/match.js
var Match;
function init_match() {
	return (init_match = __esmMin((() => {
		init_format();
		init_has();
		Match = class Match extends Has {
			test() {
				const obj = this.object;
				const pattern = this.expect;
				return super.test() === true ? true : pattern == null || obj == null ? false : pattern instanceof RegExp && obj instanceof RegExp ? false : Buffer.isBuffer(obj) && Buffer.isBuffer(pattern) ? false : typeof pattern === "symbol" ? false : pattern instanceof RegExp ? pattern.test("" + obj) : typeof obj === "string" && typeof pattern === "string" && pattern ? obj.indexOf(pattern) !== -1 : obj instanceof Date && typeof pattern === "string" ? obj.getTime() === new Date(pattern).getTime() : pattern === BigInt ? typeof obj === "bigint" : pattern === Buffer ? Buffer.isBuffer(obj) : pattern === Function ? typeof obj === "function" : pattern === Number ? typeof obj === "number" && obj === obj && isFinite(obj) : pattern === String ? typeof obj === "string" : pattern === Symbol ? typeof obj === "symbol" : pattern === Boolean ? typeof obj === "boolean" : pattern === Map ? this.isMap() : pattern === Set ? this.isSet() : pattern === Object ? obj && typeof obj === "object" : pattern === Array ? new Format(obj).isArray() : !this.isError() && pattern instanceof Error ? false : this.isError() && (pattern.message && !new Match(obj.message, { expect: pattern.message }).test() || pattern.name && !new Match(obj.name, { expect: pattern.name }).test()) ? false : this.isSet() && !(pattern instanceof Set) ? false : this.isMap() && !(pattern instanceof Map) ? false : typeof pattern === "function" && typeof obj === "object" ? obj instanceof pattern : typeof obj !== "object" || typeof pattern !== "object" ? false : "COMPLEX";
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/match-only.js
var MatchOnly;
function init_match_only() {
	return (init_match_only = __esmMin((() => {
		init_match();
		init_same();
		MatchOnly = class extends Same {
			test() {
				return Match.prototype.test.call(this);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/match-strict.js
var MatchStrict;
function init_match_strict() {
	return (init_match_strict = __esmMin((() => {
		init_match();
		MatchStrict = class extends Match {
			test() {
				if (this.expect == this.object && this.expect !== this.object) return false;
				return super.test();
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/match-only-strict.js
var MatchOnlyStrict;
function init_match_only_strict() {
	return (init_match_only_strict = __esmMin((() => {
		init_match_strict();
		init_same();
		MatchOnlyStrict = class extends Same {
			test() {
				return MatchStrict.prototype.test.call(this);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/tcompare@9.3.2_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/tcompare/dist/esm/index.js
var simple, fn, format$5, same$1, strict, has$1, hasStrict$1, match$1, matchOnly$1, matchStrict$1, matchOnlyStrict$1;
function init_esm$4() {
	return (init_esm$4 = __esmMin((() => {
		init_format();
		init_has_strict();
		init_has();
		init_match_only();
		init_match_strict();
		init_match_only_strict();
		init_match();
		init_same();
		init_strict();
		init_styles();
		simple = (o) => ({
			diff: o.print(),
			match: o.match
		});
		fn = (Cls) => (obj, pattern, options = {}) => simple(new Cls(obj, {
			...options,
			expect: pattern,
			parent: void 0
		}));
		format$5 = (obj, options = {}) => new Format(obj, options).print();
		same$1 = fn(Same);
		strict = fn(Strict);
		has$1 = fn(Has);
		hasStrict$1 = fn(HasStrict);
		match$1 = fn(Match);
		matchOnly$1 = fn(MatchOnly);
		matchStrict$1 = fn(MatchStrict);
		matchOnlyStrict$1 = fn(MatchOnlyStrict);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/extra-from-error.js
var useful, extraFromError;
function init_extra_from_error() {
	return (init_extra_from_error = __esmMin((() => {
		init_esm$3();
		useful = (at) => !!at?.fileName && typeof at.lineNumber === "number" && typeof at.columnNumber === "number";
		extraFromError = (er, extra, options) => {
			if (!!er && typeof er === "object" && er.source && typeof er.source === "object" && er.source.context) {
				const { context, ...source } = er.source;
				er.source = source;
			}
			options = options ?? {};
			extra = Object.assign(extra ?? {}, Object.fromEntries(Object.entries(options).filter(([k]) => !/^tapChild/.test(k) && !(k in (extra ?? {})))));
			if (!er || typeof er !== "object") {
				extra.error = er;
				return extra;
			}
			const st = captureError(er);
			if (st && st.length) {
				extra.stack = st.map((c) => String(c)).join("\n");
				let at;
				for (let i = 0; i < st.length; i++) if (useful(st[i])) {
					at = st[i];
					break;
				}
				extra.at = at || st[0];
			} else if (typeof er.stack === "string") {
				if (er instanceof Error) extra.stack = "";
				else extra.stack = er.stack;
				extra.at = null;
			}
			if (er.name && er.name !== "Error") extra.type = er.name;
			const { message: _, stack: __, name: ___, cause, errors, ...props } = er;
			Object.assign(extra, props);
			if (cause !== void 0) extra.cause = cause;
			if (errors !== void 0) extra.errors = errors;
			return extra;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/clean-yaml-object.js
var import___vite_browser_external$96, tryReadFile, hasOwn$2, cleanYamlObject, deleteAlways, deleteIfEmpty, deleteIfMatch, shouldDeleteKey, isEmpty;
function init_clean_yaml_object() {
	return (init_clean_yaml_object = __esmMin((() => {
		init_esm$3();
		init_libesm();
		import___vite_browser_external$96 = require___vite_browser_external();
		init_esm$4();
		init_extra_from_error();
		tryReadFile = (path) => {
			try {
				return (0, import___vite_browser_external$96.readFileSync)(path, "utf8");
			} catch (_) {
				return;
			}
		};
		hasOwn$2 = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
		cleanYamlObject = (obj, seen = /* @__PURE__ */ new Set()) => {
			seen.add(obj);
			const res = { ...obj };
			seen.add(res);
			if (hasOwn$2(res, "stack") && !hasOwn$2(res, "at")) {
				const st = Array.isArray(res.stack) ? res.stack.map((s) => String(s).trimEnd() + "\n").join("") : String(res.stack);
				const p = parseStack(st);
				res.at = p[0];
				res.stack = p.map((c) => String(c) + "\n").join("");
			}
			if (typeof res.stack === "string" && res.stack && !res.stack.endsWith("\n")) res.stack = res.stack.trimEnd() + "\n";
			/* c8 ignore start - old pre-Error.cause custom decorator */
			if (res.errorOrigin && typeof res.errorOrigin === "object") res.errorOrigin = cleanYamlObject(res.errorOrigin, seen);
			/* c8 ignore stop */
			if (res.cause && typeof res.cause === "object" && !seen.has(res.cause)) {
				seen.add(res.cause);
				const { message } = res.cause;
				const ex = extraFromError(res.cause);
				const clean = cleanYamlObject(ex, seen);
				if (message !== void 0) clean.message = message;
				res.cause = clean;
			}
			if (Array.isArray(res.errors)) {
				const cleaned = [];
				for (const e of res.errors) if (!!e && typeof e === "object") {
					seen.add(e);
					const { message } = e;
					const ex = extraFromError(e);
					const clean = cleanYamlObject(ex, seen);
					if (message !== void 0) clean.message = message;
					cleaned.push(clean);
				} else cleaned.push(e);
				res.errors = cleaned;
			}
			if (res.at && res.at instanceof CallSiteLike && res.at.fileName && res.at.absoluteFileName && res.at.lineNumber && !res.source) {
				const file = res.at.absoluteFileName;
				const content = tryReadFile(file);
				if (content) {
					const lines = content.split("\n");
					if (res.at.lineNumber <= lines.length) {
						const startLine = Math.max(res.at.lineNumber - 3, 0);
						const endLine = Math.min(res.at.lineNumber + 2, lines.length);
						const line = lines[res.at.lineNumber - 1];
						const caret = res.at.columnNumber && line && res.at.columnNumber <= line.length ? ["-".repeat(res.at.columnNumber - 1) + "^"] : [];
						const csplit = lines.slice(startLine, res.at.lineNumber).concat(caret).concat(lines.slice(res.at.lineNumber, endLine)).join("\n").trimEnd();
						if (csplit) res.source = csplit + "\n";
					}
				}
			}
			if (res.at && res.at instanceof CallSiteLike) res.at = res.at.toJSON();
			if ("found" in res && "wanted" in res && res.found !== res.wanted && !res.diff) {
				const f = res.found;
				const w = res.wanted;
				if (typeof f === "string" && typeof w === "string") res.diff = createTwoFilesPatch("expected", "actual", w + "\n", f + "\n").replace(/^=+\n/, "");
				else if (f && w && typeof f === "object" && typeof w === "object") {
					const s = strict(f, w);
					if (!s.match) res.diff = s.diff;
					else res.note = "object identities differ";
				} else {
					const ff = format$5(f);
					const fw = format$5(w);
					const fs = (typeof f === "string" ? f : ff) + "\n";
					const ws = (typeof w === "string" ? w : fw) + "\n";
					if (fw !== ff) res.diff = createTwoFilesPatch("expected", "actual", ws, fs).replace(/^=+\n/, "");
				}
				if (res.diff === "--- expected\n+++ actual\n") delete res.diff;
				if (res.diff) {
					delete res.found;
					delete res.wanted;
				}
			}
			for (const [key, value] of Object.entries(res)) if (shouldDeleteKey(key, value)) delete res[key];
			if (typeof res.message === "string") delete res.message;
			if (res.eval === true && typeof res.filename === "string" && res.filename.includes("\n")) res.filename = "<inline code>";
			if (res.cause) {
				const { cause, ...props } = res;
				return {
					...props,
					cause
				};
			}
			return res;
		};
		deleteAlways = /* @__PURE__ */ new Set([
			"todo",
			"time",
			"childId",
			"cb",
			"name",
			"indent",
			"skip",
			"bail",
			"diagnostic",
			"buffered",
			"parent",
			"failSkip",
			"failTodo",
			"failOnly",
			"grep",
			"grepInvert",
			"only",
			"saveFixture",
			"env"
		]);
		deleteIfEmpty = /* @__PURE__ */ new Set([
			"at",
			"stack",
			"context",
			"debug",
			"runOnly",
			"compareOptions"
		]);
		deleteIfMatch = [
			/^_?tapChild/,
			/^tapStream/,
			/^tapMochaTest/
		];
		shouldDeleteKey = (key, value) => deleteAlways.has(key) || deleteIfEmpty.has(key) && isEmpty(value) || deleteIfMatch.some((r) => r.test(key));
		isEmpty = (obj) => {
			if (!obj) return true;
			if (typeof obj !== "object") return false;
			if (Array.isArray(obj)) return obj.length === 0;
			for (const _ in obj) return false;
			return true;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/diags.js
var hasDefinedKey, diags;
function init_diags() {
	return (init_diags = __esmMin((() => {
		init_esm$1();
		init_clean_yaml_object();
		hasDefinedKey = (o) => {
			for (const v of Object.values(o)) if (v !== void 0 && v !== null) return true;
			return false;
		};
		diags = (obj) => {
			const clean = cleanYamlObject(obj);
			if (!clean || typeof clean !== "object" || !hasDefinedKey(clean)) return "";
			return "  ---\n" + esm_default.stringify(clean).split("\n").map((l) => l.trim() ? "  " + l : l.trim()).join("\n") + "  ...\n";
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/lists.js
var Lists;
function init_lists() {
	return (init_lists = __esmMin((() => {
		Lists = class {
			fail = [];
			todo = [];
			skip = [];
			pass = [];
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/message-from-error.js
var messageFromError, isErrorLike;
function init_message_from_error() {
	return (init_message_from_error = __esmMin((() => {
		messageFromError = (er) => {
			if (typeof er === "string") return er;
			if (isErrorLike(er)) {
				const { name, message, stack, error, code } = er;
				if (error && typeof error == "string") return error;
				const nc = name && typeof name === "string" ? `${name}: ` : "";
				const ncCode = nc && typeof code === "string" ? `${name} [${code}]: ` : "";
				if (message && typeof message === "string") return message;
				if (typeof stack === "string" && stack.trim()) {
					const lines = stack.trim().split("\n");
					const line = String(lines[0]);
					return name && line.startsWith(nc) ? line.substring(nc.length) : ncCode && line.startsWith(ncCode) ? line.substring(ncCode.length) : line;
				}
			}
			return "unhandled error";
		};
		isErrorLike = (er) => !!er && typeof er === "object" && (er instanceof Error || typeof er.error !== "undefined" || typeof er.name !== "undefined" || typeof er.message !== "undefined" || typeof er.stack !== "undefined") && (er.code === void 0 || typeof er.code === "string");
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/base.js
var import___vite_browser_external$93, import___vite_browser_external$94, import___vite_browser_external$95, unsetContext, TapWrap, debug, Base;
function init_base$1() {
	return (init_base$1 = __esmMin((() => {
		init_mjs();
		import___vite_browser_external$93 = require___vite_browser_external();
		init_esm();
		import___vite_browser_external$94 = require___vite_browser_external();
		import___vite_browser_external$95 = require___vite_browser_external();
		init_esm$2();
		init_counts();
		init_diags();
		init_extra_from_error();
		init_lists();
		init_message_from_error();
		unsetContext = Symbol("TAP.context unset");
		TapWrap = class extends import___vite_browser_external$93.AsyncResource {
			test;
			onDestroy;
			constructor(test) {
				super(`tap.${test.constructor.name}`);
				this.test = test;
			}
			emitDestroy() {
				this.onDestroy?.();
				super.emitDestroy();
				return this;
			}
		};
		debug = (name) => (...args) => {
			const prefix = `TAP ${process.pid} ${name}: `;
			const msg = (0, import___vite_browser_external$95.format)(...args).trim();
			console.error(prefix + msg.split("\n").join(`\n${prefix}`));
		};
		Base = class Base extends Minipass {
			/**
			* Set upon test completion when a child test is ready to be processed by its
			* parent.
			*/
			readyToProcess = false;
			/**
			* Options provided to this test
			*/
			options;
			/**
			* number of spaces to indent the TAP stream
			*/
			indent;
			/**
			* TapWrap AsyncResource that limits the async-hook-domain
			*
			* @group Internal Machinery
			*/
			hook;
			/**
			* the async-hook-domain that catches throws and Promise rejections
			*
			* @group Internal Machinery
			*/
			hookDomain;
			/**
			* The timer that fires when the test times out
			*
			* @group Internal Machinery
			*/
			timer;
			/**
			* Set to true when the test times out, so its failure status can be
			* determined later.
			*/
			timedOut = false;
			/**
			* The tap parser attached to this TAP stream
			*
			* @group Internal Machinery
			*/
			parser;
			/**
			* Method that writes to stderr when `debug: true` is set in the options,
			* or no-ops otherwise
			*/
			debug;
			/**
			* The count of all assertions that this stream emitted
			*
			* @group Test Reflection
			*/
			counts;
			/**
			* Lists of todo, skip, and failure test points. If `passes: true` is
			* set in the options, then passing test points will also be tracked.
			*
			* @group Test Reflection
			*/
			lists;
			/**
			* the name of this test
			*
			* @group Test Reflection
			*/
			name;
			/**
			* Set on completion. The results of the test run.
			*
			* @group Test Reflection
			*/
			results;
			/**
			* Parent test of this TAP stream
			*
			* @group Internal Machinery
			*/
			parent;
			/**
			* Nesting level, for serialization to node test runner
			*
			* Note that this is zero for parent-less tests, and *also* zero
			* for the first level of children.
			*/
			nestingLevel = 0;
			/**
			* Bail out on the first failed test point
			*/
			bail;
			/**
			* Treat non-TAP data as an error.
			* May be set with `pragma +strict` in the TAP stream, or unset with
			* `pragma: -strict`.
			*/
			strict;
			/**
			* Do not emit the `TAP version 14` line at the start
			*/
			omitVersion;
			/**
			* Do not elide extraneous whitespace and empty lines.
			*/
			preserveWhitespace;
			/**
			* Unrecoverable TAP protocol errors in the stream
			*
			* @group Test Reflection
			*/
			errors;
			/**
			* Numeric identifier for this test
			*/
			childId;
			/**
			* Any arbitrary data that is provided to this test object. Often, this
			* is set in a `t.before()` or `t.beforeEach()` method. Scalar values
			* are inherited by child tests. Object values are extended in child
			* tests using `Object.create()`.
			*/
			#context = unsetContext;
			get context() {
				if (this.#context === unsetContext) this.#context = Object.create(null);
				return this.#context;
			}
			set context(c) {
				this.#context = c;
			}
			/**
			* the TAP stream data for buffered tests
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			output;
			/**
			* True if this test should be buffered and only processed on completion
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			buffered;
			/**
			* True if this test emitted a bailout
			*
			* @group Test Reflection
			*/
			bailedOut;
			/**
			* high resolution bigint time when this test started
			*
			* @group Internal Machinery
			*/
			start;
			#started = false;
			/**
			* Amount of time in milliseconds that this test took to complete.
			*
			* @group Test Reflection
			*/
			time;
			/**
			* High resolution time in ns that this test took to complete.
			*
			* @group Test Reflection
			*/
			hrtime;
			/**
			* True if this test should be buffered and only emit data if it fails
			*/
			silent;
			/**
			* A `Deferred` promise wrapper that is resolved when this test completes.
			*
			* @group Internal Machinery
			*/
			deferred;
			#printedOutput = false;
			#writable = true;
			constructor(options = {}) {
				super({ encoding: "utf8" });
				Object.defineProperty(this, Symbol.toStringTag, {
					value: this.constructor.name,
					configurable: true
				});
				this.hook = new TapWrap(this);
				this.options = options;
				this.counts = new Counts();
				this.lists = new Lists();
				this.silent = !!options.silent;
				this.bail = !!options.bail;
				this.strict = !!options.strict;
				this.omitVersion = !!options.omitVersion;
				this.preserveWhitespace = options.preserveWhitespace !== false;
				this.buffered = this.silent ? options.buffered === void 0 : !!options.buffered;
				this.bailedOut = false;
				this.errors = [];
				this.parent = options.parent;
				if (this.parent?.parent) this.nestingLevel = this.parent.nestingLevel + 1;
				this.time = 0;
				this.hrtime = 0n;
				this.start = 0n;
				this.childId = options.childId || 0;
				this.output = "";
				this.indent = options.indent || "";
				this.name = options.name || "(unnamed test)";
				this.hook.runInAsyncScope(() => {
					this.hookDomain = new Domain((er, type) => {
						/* c8 ignore start */
						if (!er || typeof er !== "object") er = { error: er };
						er.tapCaught = type;
						this.threw(er);
					});
				});
				this.debug = !!options.debug ? debug(this.name) : () => {};
				this.parser = options.parser || new Parser({
					bail: this.bail,
					strict: this.strict,
					omitVersion: this.omitVersion,
					preserveWhitespace: this.preserveWhitespace,
					passes: this.options.passes,
					name: this.name
				});
				this.#setupParser();
				if (options.skip || options.todo) this.main = Base.prototype.main;
			}
			#isFilterSkip(res) {
				return typeof res.skip === "string" && /^filter: (only|\/.*\/)$/.test(res.skip);
			}
			#onParserResult(res) {
				this.counts.total++;
				const type = res.todo ? "todo" : res.skip ? "skip" : !res.ok ? "fail" : "pass";
				this.counts[type]++;
				if (type === "pass" && this.options.passes) this.lists.pass.push(res);
				else if (type === "todo") this.lists.todo.push(res);
				else if (type === "skip") {
					if (!this.#isFilterSkip(res)) this.lists.skip.push(res);
				} else if (type === "fail") this.lists.fail.push(res);
			}
			#setupParser() {
				this.parser.on("line", (l) => this.#online(l));
				this.parser.once("bailout", (reason) => this.onbail(reason));
				this.parser.on("complete", (result) => this.oncomplete(result));
				this.parser.on("result", (res) => this.#onParserResult(res));
			}
			/**
			* Set the amount of time in milliseconds before this test is considered
			* a timeout. The time is counted from right now, so for example, repeatedly
			* calling `t.setTimeout(100)` can keep it going indefinitely, as long as
			* you call it more often than every 100ms.
			*
			* Calling `setTimeout(0)` will remove the timer and allow the test to run
			* indefinitely.
			*
			* @group Test Lifecycle Management
			*/
			setTimeout(n) {
				if (this.timer) clearTimeout(this.timer);
				if (n <= 0) {
					this.timer = void 0;
					delete this.options.timeout;
				} else {
					this.options.timeout = n;
					this.timer = setTimeout(() => this.timeout(), n);
					/* c8 ignore start */
					if (this.timer.unref) this.timer.unref();
				}
			}
			/**
			* Called when a timeout occurs. Only exposed because it has to be called
			* and/or extended by other classes, which all have their own sorts of
			* timeout behavior specific to the type of thing they represent.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			timeout(options = {
				expired: this.name,
				message: "timeout!"
			}) {
				this.timedOut = true;
				const { message = "timeout!" } = options;
				this.setTimeout(0);
				options.expired = options.expired || this.name;
				const extra = {
					...options,
					message,
					stack: "",
					at: {}
				};
				const threw = this.threw({ message }, extra);
				delete extra.stack;
				delete extra.at;
				if (threw) this.emit("timeout", threw);
			}
			/**
			* Run the `main` test function. Called by
			* {@link @tapjs/core!test-base.TestBase} when starting a subtest.
			* Initializes the TapWrap hook
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			runMain(cb) {
				this.debug("BASE runMain");
				this.start = import___vite_browser_external$94.hrtime.bigint();
				this.#started = true;
				if (this.#context === unsetContext) {
					const ctx = ("context" in this.options ? this.options.context : this.parent?.context) ?? null;
					this.#context = typeof ctx === "object" ? Object.create(ctx) : ctx;
				}
				this.hook.runInAsyncScope(this.main, this, cb);
			}
			/**
			* Returns true if this test has begun
			*
			* @group Test Reflection
			*/
			get started() {
				return this.#started;
			}
			/**
			* True if the test has printed *some* output of any kind
			*
			* @group Test Reflection
			*/
			get printedOutput() {
				return this.#printedOutput;
			}
			/**
			* Boolean indicating whether the underlying stream can be written to,
			* or if it has been ended.
			*/
			get streamWritable() {
				return this.#writable;
			}
			/**
			* The main test function. For this Base class, this is a no-op. Subclasses
			* implement this in their specific ways.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			main(cb) {
				cb();
			}
			/**
			* Stream write method.
			*
			* For buffered tests, this collects the output in the
			* {@link @tapjs/core!base.Base#output}
			* field. Sets {@link @tapjs/core!base.Base#printedOutput} to `true` when
			* called.
			*
			* Note: you *probably* never need to call this. Instead, use the various
			* assertion methods and other parts of the API.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			write(c) {
				this.#printedOutput = true;
				if (this.buffered || this.silent) {
					this.output += c;
					return true;
				}
				if (!this.#writable) return false;
				return super.write(c);
			}
			/**
			* Method called when the parser encounters a bail out
			*
			* Extended by {@link @tapjs/core!test-base.TestBase}
			*/
			onbail(reason) {
				this.bailedOut = reason || true;
				this.emit("bailout", reason);
			}
			/**
			* Method called when parser emits a line of TAP data
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			#online(line) {
				this.debug("LINE %j", line, [this.name, this.indent]);
				return this.write(this.indent + line);
			}
			/**
			* Method called when the parser completes and emits its final results
			*
			* Extended by {@link @tapjs/core!worker.Worker} and
			* {@link @tapjs/core!tap.TAP} classes
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			oncomplete(results) {
				if (this.start) {
					this.hrtime = import___vite_browser_external$94.hrtime.bigint() - this.start;
					this.time = results.time || Math.floor(Number(this.hrtime) / 1e3) / 1e3;
				}
				this.debug("ONCOMPLETE %j %j", this.name, results);
				/* c8 ignore start */
				if (this.results) Object.assign(results, this.results);
				/* c8 ignore stop */
				this.results = results;
				this.emit("complete", results);
				const errors = results.failures.filter((f) => f.tapError).map((f) => {
					delete f.diag;
					delete f.ok;
					return f;
				});
				if (errors.length) this.errors = errors;
				this.#writable = false;
				super.end();
			}
			/**
			* extension point for plugins that want to be notified when the test
			* is about to end, whether explicitly or implicitly.
			*
			* If the function returns a Promise, it will be awaited before ending
			* the TAP stream.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			onbeforeend() {}
			/**
			* extension point for plugins that want to be notified when the test
			* is completely done, and terminating its parser.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			onEOF() {}
			/**
			* extension point for TestBase to know when a child tests is done being
			* processed and it's safe to move on to the next one.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			ondone() {}
			/**
			* EventEmitter emit method, but closes the
			* {@link @tapjs/core!base.Base#hook} and
			* {@link @tapjs/core!base.Base#hookDomain} when emitting `'end'`.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			emit(ev, ...data) {
				const ret = super.emit(ev, ...data);
				if (ev === "end") {
					this.ondone();
					this.hook.emitDestroy();
					this.hookDomain.destroy();
				}
				return ret;
			}
			/**
			* Mark the test as ended. In this base class, this is a no-op, but
			* in {@link @tapjs/core!test-base.TestBase}, it also triggers the other
			* end-of-test operations.
			*/
			end() {
				return this;
			}
			/**
			* Method called when an unrecoverable error is encountered in a test.
			*
			* Typically, in tests you would not call this, you'd just actually throw
			* an error.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			threw(er, extra, proxy = false, ended = false) {
				this.debug("BASE.threw", er);
				this.hook.emitDestroy();
				this.hookDomain.destroy();
				if (typeof er === "string") er = { message: er };
				else if (!er || typeof er !== "object") er = { error: er };
				if (this.name && !proxy) er.test = this.name;
				const message = messageFromError(er);
				if (!extra) extra = extraFromError(er, extra);
				extra.message = message;
				this.parser.ok = false;
				if (!ended && !this.results && (this.parser.planEnd === -1 || this.parser.count < this.parser.planEnd)) return extra;
				this.debug("Base.threw, but finished", this.name, this.results, extra.message);
				const alreadyBailing = this.results?.ok === false && this.bail || this.parser.bailedOut || this.results?.bailout;
				if (this.results) this.results.ok = false;
				if (this.parent) this.parent.threw(er, extra, true);
				else if (!alreadyBailing) {
					if (!er.stack) console.error(er);
					else {
						/* c8 ignore start */
						const name = er.name || "Error";
						/* c8 ignore stop */
						console.error("%s: %s", name, extra.message);
						console.error(diags(extra));
					}
				}
			}
			/**
			* returns true if the test has not as yet encountered any failures
			*
			* @group Test Reflection
			*/
			passing() {
				return this.parser.ok && this.results?.ok !== false;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/proc.js
var import___vite_browser_external$92, proc$1, argv, cwd, argvRelative, env;
function init_proc() {
	return (init_proc = __esmMin((() => {
		import___vite_browser_external$92 = require___vite_browser_external();
		proc$1 = typeof process === "object" && process ? process : void 0;
		argv = proc$1?.argv || [];
		cwd = proc$1?.cwd?.() || ".";
		argvRelative = argv.map((s) => s.startsWith(cwd) ? (0, import___vite_browser_external$92.relative)(cwd, s).replace(/\\/g, "/") : s);
		env = proc$1?.env || {};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/main-script.js
var mainScript;
function init_main_script() {
	return (init_main_script = __esmMin((() => {
		init_proc();
		mainScript = (def = "TAP") => {
			if (typeof repl !== "undefined" || proc$1._forceRepl || "_eval" in proc$1) return def;
			return argv[1] || def;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/parse-test-args.js
var parseTestArgs, todoCb;
function init_parse_test_args() {
	return (init_parse_test_args = __esmMin((() => {
		parseTestArgs = (...args) => {
			let name = void 0;
			let extra = void 0;
			let cb = void 0;
			const defaultName = args[3] || "";
			for (let i = 0; i < 3 && i < args.length; i++) {
				const arg = args[i];
				if (name === void 0 && (typeof arg === "string" || typeof arg === "number")) name = "" + arg;
				else if (arg && typeof arg === "object") {
					extra = arg;
					if (name === void 0) name = null;
				} else if (typeof arg === "function") {
					if (extra === void 0) extra = {};
					if (name === void 0) name = null;
					cb = arg;
				} else if (arg === false) continue;
				else if (typeof arg !== "undefined") throw new TypeError("invalid test argument: " + typeof arg);
			}
			if (!extra) extra = {};
			const bex = extra;
			if (!cb && defaultName !== "/dev/stdin") bex.todo = bex.todo || true;
			if (!name && bex.name) name = bex.name;
			if (!name && cb && cb.name) name = cb.name;
			name = name || defaultName;
			bex.name = name;
			const opts = extra;
			opts.cb = cb || todoCb;
			return opts;
		};
		todoCb = () => {
			throw new Error("callback called for TODO test");
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/is-actual-promise@1.0.2/node_modules/is-actual-promise/dist/esm/index.js
var isPromise;
function init_esm$5() {
	return (init_esm$5 = __esmMin((() => {
		isPromise = (p) => !!p && (p instanceof Promise || (typeof p === "object" || typeof p === "function") && typeof p.then === "function" && typeof p.catch === "function" && typeof p.finally === "function");
	})))();
}
// ../../common/temp/node_modules/.pnpm/trivial-deferred@2.0.0/node_modules/trivial-deferred/dist/mjs/index.js
var Deferred;
function init_mjs$1() {
	return (init_mjs$1 = __esmMin((() => {
		Deferred = class {
			/**
			* Resolve the promise
			*/
			resolve;
			/**
			* Reject the promise
			*/
			reject;
			/**
			* The promise that gets resolved or rejected
			*/
			promise = new Promise((res, rej) => {
				this.resolve = res;
				this.reject = rej;
			});
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/esc.js
var esc$1;
function init_esc() {
	return (init_esc = __esmMin((() => {
		esc$1 = (str) => str.replace(/\\/g, "\\\\").replace(/#/g, "\\#");
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/test-point.js
var TestPoint, tpMessage;
function init_test_point() {
	return (init_test_point = __esmMin((() => {
		init_diags();
		init_esc();
		TestPoint = class {
			ok;
			name;
			message;
			extra;
			res;
			constructor(ok, message, extra) {
				extra = extra || {};
				this.ok = ok ? "ok " : "not ok ";
				message = message.trim().replace(/[\n\r]/g, " ").replace(/\t/g, "  ");
				this.res = {
					ok,
					message,
					extra
				};
				this.extra = extra;
				this.name = message;
				this.message = tpMessage(esc$1(this.name), extra);
			}
		};
		tpMessage = (description, extra) => {
			let message = description ? ` - ${description}` : "";
			if (extra.skip) {
				message += " # SKIP";
				if (typeof extra.skip === "string") message += " " + esc$1(extra.skip);
			} else if (extra.todo) {
				message += " # TODO";
				if (typeof extra.todo === "string") message += " " + esc$1(extra.todo);
			} else if (extra.time) message += " # time=" + extra.time + "ms";
			const diagYaml = extra.diagnostic ? "\n" + diags(extra) : "";
			message += diagYaml + "\n";
			return message;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/waiter.js
var Waiter;
function init_waiter() {
	return (init_waiter = __esmMin((() => {
		Waiter = class {
			/**
			* Callback to call when the promise resolves, or null if not provided
			*/
			cb;
			/**
			* whether or not this waiter is ready to process
			*/
			ready = false;
			/**
			* The resolved value, or the error that was raised on rejection
			*/
			value = void 0;
			/**
			* True if the promise resolved successfully
			*/
			resolved = false;
			/**
			* True if the promise rejected
			*/
			rejected = false;
			/**
			* Set when the Waiter's promise has either resolved or rejected
			*/
			done = false;
			finishing = false;
			expectReject;
			promise;
			resolve = null;
			constructor(promise, cb, expectReject = false) {
				this.cb = cb;
				this.expectReject = !!expectReject;
				this.promise = new Promise((res) => this.resolve = res);
				promise.then((value) => {
					/* c8 ignore start */
					if (this.done) return;
					/* c8 ignore stop */
					this.resolved = true;
					this.value = value;
					this.done = true;
					this.finish();
				}).catch((er) => this.reject(er));
			}
			/**
			* called when the promise rejects
			*/
			reject(er) {
				/* c8 ignore start */
				if (this.done) return;
				/* c8 ignore stop */
				this.value = er;
				this.rejected = true;
				this.done = true;
				this.finish();
			}
			/**
			* Tell the waiter to abandon the promise and stop waiting.
			* Called when tests time out or bail out.
			*/
			abort(er) {
				/* c8 ignore start */
				if (this.done) return;
				/* c8 ignore stop */
				this.ready = true;
				this.finishing = false;
				this.done = true;
				this.value = er;
				this.rejected = !this.expectReject;
				return this.finish();
			}
			/**
			* Called when the waiter is ready, and processed by its owning
			* {@link @tapjs/core!test-base.TestBase}
			*/
			finish() {
				if (this.ready && this.done && !this.finishing) {
					this.finishing = true;
					this.cb?.(this);
					this.resolve?.();
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/implicit-end-sigil.js
var IMPLICIT;
function init_implicit_end_sigil() {
	return (init_implicit_end_sigil = __esmMin((() => {
		IMPLICIT = Symbol.for("implicit end");
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/normalize-message-extra.js
var normalizeMessageExtra;
function init_normalize_message_extra() {
	return (init_normalize_message_extra = __esmMin((() => {
		normalizeMessageExtra = (defaultMessage, [message, extra]) => {
			if (message && typeof message === "object") return [defaultMessage, message];
			return [message || defaultMessage, extra || {}];
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/test-base.js
var import___vite_browser_external$88, import___vite_browser_external$89, import___vite_browser_external$90, import___vite_browser_external$91, VERSION, queueEmpty, EOF, TestBase;
function init_test_base() {
	return (init_test_base = __esmMin((() => {
		init_esm$3();
		init_esm$5();
		import___vite_browser_external$88 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$89 = require___vite_browser_external();
		import___vite_browser_external$90 = require___vite_browser_external();
		import___vite_browser_external$91 = require___vite_browser_external();
		init_esm$2();
		init_mjs$1();
		init_base$1();
		init_esc();
		init_extra_from_error();
		init_main_script();
		init_proc();
		init_test_point();
		init_waiter();
		init_implicit_end_sigil();
		init_normalize_message_extra();
		VERSION = "TAP version 14\n";
		queueEmpty = (t) => t.queue.length === 0 || t.queue.length === 1 && t.queue[0] === VERSION;
		EOF = Symbol("EOF");
		TestBase = class extends Base {
			/**
			* Attached when the Test class is instantiated from a TestBase,
			* as a reference to the final plugged-in Test instance.
			* If TestBase is used directly (outside the context of a plugin)
			* or during plugin setup time, this will be undefined, so watch out.
			*
			* @group Test Reflection
			*/
			t;
			/**
			* A promise that resolves when the test is done.
			*
			* @group Internal Machinery
			*/
			donePromise;
			/**
			* The number of subtests to run in parallel, if allowed
			*
			* @group Test Lifecycle Management
			*/
			jobs;
			/**
			* Array of all subtests that have been added/scheduled,
			* and have not yet completed.
			*
			* @group Internal Machinery
			*/
			subtests = [];
			/**
			* The pool of parallel tests currently in process
			*
			* @group Internal Machinery
			*/
			pool = /* @__PURE__ */ new Set();
			/**
			* Queue of items awaiting processing. Can be any
			* {@link @tapjs/core!test-base.QueueEntry} item.
			*
			* @group Internal Machinery
			*/
			queue = [VERSION];
			/**
			* Function that will get this test as an argument when it is processed
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			cb;
			/**
			* The count of all assertions made directly on this test.
			*
			* @group Test Reflection
			*/
			count = 0;
			/**
			* Set true when {@link @tapjs/core!test-base.TestBase#end} is called
			*/
			ended = false;
			/**
			* Show diagnostics for this test. A value of `null` means that
			* diagnostics will be shown only if the test is failing.
			*/
			diagnostic = null;
			#planEnd = -1;
			#planAt;
			#printedResult = false;
			#endingAll = false;
			#endingAllSub = false;
			#explicitEnded = false;
			#explicitPlan = false;
			#promiseEnded = false;
			#multiEndThrew = false;
			#n = 0;
			#noparallel = false;
			#occupied = null;
			#awaitingEnd = false;
			#pushedBeforeEnd = false;
			#nextChildId = 1;
			#currentAssert;
			#processing = false;
			#doingStdinOnly = false;
			#calledOnEOF = false;
			#jobIds;
			/**
			* Subtests that are currently in process.
			*
			* @group Internal Machinery
			*/
			activeSubtests = /* @__PURE__ */ new Set();
			/**
			* Count of all asserts in this and all child tests,
			* excluding child test summary points
			*
			* @group Test Reflection
			*/
			get assertTotals() {
				return this.counts;
			}
			/**
			* true if the test has printed at least one TestPoint
			*
			* @group Test Reflection
			*/
			get printedResult() {
				return this.#printedResult;
			}
			/**
			* true if the test is currently waiting for something to finish
			*
			* @group Test Reflection
			*/
			get occupied() {
				return !!this.#occupied;
			}
			constructor(options) {
				super(options);
				this.parser.on("result", (r) => {
					this.emit("assert", r);
				});
				this.jobs = options.jobs && Math.max(options.jobs, 1) || 1;
				if (typeof options.diagnostic === "boolean") this.diagnostic = options.diagnostic;
				if (options.cb) this.#setCB(options.cb);
				this.#jobIds = /* @__PURE__ */ new Set();
			}
			#setCB(cb) {
				this.cb = (...args) => this.hook.runInAsyncScope(cb, this.t || this, ...args);
			}
			/**
			* immediately exit this and all parent tests with a TAP
			* Bail out! message.
			*
			* @group Test Lifecycle Management
			*/
			bailout(message) {
				if (this.parent && (this.results || this.ended)) this.parent.bailout(message);
				else {
					this.#process();
					message = message ? " " + ("" + esc$1(message)).trim() : "";
					message = message.replace(/[\r\n]/g, " ");
					this.parser.write("Bail out!" + message + "\n");
				}
				this.#end(IMPLICIT);
				this.#process();
			}
			/**
			* output a TAP comment, formatted like console.log()
			*
			* If the test is currently awaiting a child test, it will be deferred
			* until after the child test completes.
			*
			* If the test is already completed, the comment will be emitted
			* on the parent, or if no parent is available, it will be printed
			* to standard output.
			*/
			comment(...args) {
				const message = ("# " + (0, import___vite_browser_external$91.format)(...args).split(/\r?\n/).join("\n# ")).trim() + "\n";
				if (this.results || this.ended || this.#awaitingEnd) {
					if (this.streamWritable) {
						super.write(message);
						this.parser.emit("comment", message.trim());
					} else if (this.parent) this.parent.comment(...args);
					else console.log(message.trimEnd());
				} else if (this.#occupied) {
					this.queue.push(message);
					this.#process();
				} else this.parser.write(message);
			}
			/**
			* Called when the test times out.
			* Options are passed as diagnostics to the threw() method
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			timeout(options = { expired: this.name }) {
				options.expired = options.expired || this.name;
				if (this.#occupied && this.#occupied instanceof Base) this.#occupied.timeout(options);
				else super.timeout(options);
				this.#end(IMPLICIT);
			}
			/**
			* Set TAP pragma configs to affect the behavior of the parser.
			* Only `strict` is supported by the parser.
			*/
			pragma(set) {
				const p = Object.keys(set).reduce((acc, i) => acc + "pragma " + (set[i] ? "+" : "-") + i + "\n", "");
				this.queue.push(p);
				this.#process();
			}
			plan(n, comment, implicit) {
				if (this.bailedOut) return;
				if (this.#explicitPlan) throw new Error("Cannot set plan more than once");
				this.#explicitPlan = implicit !== IMPLICIT;
				if (this.#explicitPlan) this.#planAt = at$2(this.plan);
				if (this.#planEnd !== -1) throw new Error("Cannot set plan after test has ended");
				if (typeof n !== "number" || n < 0 || n !== Math.floor(n)) throw new TypeError("plan must be a non-negative integer");
				const ending = this.count !== 0 || n === 0;
				if (n === 0 && comment && !this.options.skip) this.options.skip = comment;
				this.#planEnd = n;
				comment = comment ? " # " + esc$1(comment.trim()) : "";
				this.queue.push("1.." + n + comment + "\n");
				if (ending) this.#end(IMPLICIT);
				else this.#process();
			}
			/**
			* A passing (ok) Test Point.
			*
			* @group Assertion Methods
			*/
			pass(...[msg, extra]) {
				this.currentAssert = this.pass;
				const me = normalizeMessageExtra("(unnamed test)", [msg, extra]);
				this.#printResult(true, ...me);
				return true;
			}
			/**
			* A failing (not ok) Test Point
			*
			* @group Assertion Methods
			*/
			fail(...[msg, extra]) {
				this.currentAssert = this.fail;
				const me = normalizeMessageExtra("(unnamed test)", [msg, extra]);
				this.#printResult(false, ...me);
				return !!(me[1].todo || me[1].skip);
			}
			/**
			* The current assertion being processed. Set at the start of all
			* assertions, and used for calculating stack traces.
			*
			* @group Internal Machinery
			*/
			get currentAssert() {
				return this.#currentAssert;
			}
			set currentAssert(fn) {
				if (!this.#currentAssert && typeof fn === "function") this.#currentAssert = fn;
			}
			#inheritFlags(extra) {
				for (const k of [
					"bail",
					"debug",
					"passes",
					"failTodo",
					"failSkip",
					"failOnly",
					"diagnostic"
				]) if (extra[k] === void 0 && typeof this.options[k] === "boolean") extra[k] = this.options[k];
			}
			/**
			* Print a Test Point.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			#printResult(ok, message, extra, front = false) {
				this.currentAssert = this.#printResult;
				this.#printedResult = true;
				const n = this.count + 1;
				const fn = this.currentAssert;
				this.#currentAssert = void 0;
				if (this.#planEnd !== -1 && n > this.#planEnd) {
					if (!this.passing()) return;
					const failMessage = this.#promiseEnded ? "test assertion after Promise resolution" : this.#explicitEnded ? "test assertion after end() was called" : this.#explicitPlan ? "test assertion count exceeds plan" : /* c8 ignore start */ "assertion after automatic end";
					/* c8 ignore stop */
					const er = new Error(failMessage, { cause: {
						test: this.name,
						plan: this.#planEnd
					} });
					Error.captureStackTrace(er, fn);
					this.threw(er, extraFromError(er));
					return;
				}
				if (extra.skip && this.options.failSkip) {
					extra.failedSkip = extra.skip;
					delete extra.skip;
					ok = false;
				}
				if (extra.todo && this.options.failTodo) {
					extra.failedTodo = extra.todo;
					delete extra.todo;
					ok = false;
				}
				if (extra.only && this.options.failOnly) {
					extra.failedOnly = "only:true tests not allowed";
					delete extra.only;
					ok = false;
				}
				if (typeof extra.diagnostic === "boolean" ? extra.diagnostic : typeof this.diagnostic === "boolean" ? this.diagnostic : extra.skip || extra.todo ? false : !ok) extra.diagnostic = true;
				if (extra.at === null) {
					delete extra.at;
					delete extra.stack;
				} else if (typeof extra.stack === "string" && extra.stack && !extra.at) {
					const parsed = parseStack(extra.stack);
					extra.at = parsed[0];
					extra.stack = parsed.map((c) => String(c) + "\n").join("");
				} else if (!extra.at && typeof fn === "function") {
					const showStack = !ok && !extra.skip && !extra.todo;
					if (showStack || extra.diagnostic === true) {
						const st = capture$1(80, fn);
						extra.at = st[0];
						if (showStack) extra.stack = st.map((c) => String(c)).join("\n");
					}
				}
				this.count = n;
				message = message + "";
				const res = {
					ok,
					message,
					extra
				};
				this.#inheritFlags(extra);
				const tp = new TestPoint(ok, message, extra);
				if (front) tp.message = tp.message.trimEnd() + "\n\n";
				if (this.#occupied && this.#occupied instanceof Waiter && this.#awaitingEnd) front = true;
				if (front) {
					if (extra.tapChildBuffer || extra.tapChildBuffer === "") {
						this.#writeSubComment(tp);
						this.parser.write(extra.tapChildBuffer);
					}
					this.emit("result", res);
					this.parser.write(tp.ok + ++this.#n + tp.message);
					if (this.bail && !ok && !extra.skip && !extra.todo) this.parser.write("Bail out! " + message + "\n");
				} else {
					this.queue.push(tp);
					if (this.bail && !ok && !extra.skip && !extra.todo) this.queue.push("Bail out! " + message + "\n");
				}
				this.#process();
				if (this.#planEnd === this.count) {
					if (!this.#awaitingEnd && !this.#occupied) this.#end(IMPLICIT);
					else this.#awaitingEnd ||= IMPLICIT;
				}
				this.#process();
			}
			/**
			* Explicitly mark the test as completed, outputting the TAP plan line if
			* needed.
			*
			* This is not required to be called if the test function returns a promise,
			* or if a plan is explicitly declared and eventually fulfilled.
			*
			* @group Test Lifecycle Management
			*/
			end(implicit) {
				this.#end(implicit);
				return this;
			}
			/**
			* The leading `# Subtest` comment that introduces a child test
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			#writeSubComment(p) {
				/* c8 ignore stop */
				const comment = `# Subtest${p.name ? ": " + esc$1(p.name) : ""}\n`;
				this.parser.write(comment);
			}
			/**
			* Await the end of a Promise before proceeding.
			* The supplied callback is called with the Waiter object.
			*
			* This is internal, used in some plugins when a promise must be awaited
			* before proceeding. In normal test usage, it's usually best to simply use
			* an async test function and `await` promises as normal.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			waitOn(promise, cb, expectReject = false) {
				const w = new Waiter(promise, (w) => {
					import___vite_browser_external$88.default.equal(this.#occupied, w);
					if (cb) cb(w);
					this.#occupied = null;
					this.#process();
				}, expectReject);
				if (this.queue[0] === VERSION) {
					this.queue.shift();
					this.queue.unshift(VERSION, w);
				} else this.queue.unshift(w);
				this.#process();
				return w.promise;
			}
			#end(implicit) {
				if (this.#doingStdinOnly && implicit !== IMPLICIT) throw new Error("cannot explicitly end while in stdinOnly mode");
				this.debug("END %s implicit=%j", this.name, implicit === IMPLICIT);
				if (this.ended && implicit === IMPLICIT) {
					this.debug("already ended, ignore implicit end");
					return;
				}
				const obe = this.onbeforeend;
				if (obe && !this.#pushedBeforeEnd) {
					this.debug("push obe");
					this.#pushedBeforeEnd = true;
					if (!queueEmpty(this) || this.#occupied) {
						this.queue.push(obe);
						this.#process();
					} else {
						const ret = obe();
						if (isPromise(ret)) this.waitOn(ret);
					}
				}
				if (!queueEmpty(this) || this.#occupied) {
					this.debug("#end: queue not empty, or occupied", this.#awaitingEnd, this.#occupied, this.queue);
					if (!this.#awaitingEnd) this.#awaitingEnd = implicit === IMPLICIT ? IMPLICIT : true;
					return this.#process();
				}
				if (implicit !== IMPLICIT) {
					if (this.#explicitEnded && this.#awaitingEnd !== true) {
						this.debug("multi-end");
						if (!this.#multiEndThrew) {
							this.#multiEndThrew = true;
							const er = /* @__PURE__ */ new Error("test end() method called more than once");
							Error.captureStackTrace(er, this.#currentAssert || this.end);
							er.cause = { test: this.name };
							this.threw(er);
						}
						return;
					}
					this.debug("set #explicitEnded=true");
					this.#explicitEnded = true;
					this.#awaitingEnd = false;
				}
				if (this.#planEnd === -1 && !this.#doingStdinOnly) {
					this.debug("END(%s) implicit plan", this.name, this.count);
					const c = this.count === 0 && !this.parent ? "no tests found" : "";
					this.plan(this.count, c, IMPLICIT);
				} else if (!this.ended && this.#planEnd !== -1) {
					const count = this.#endingAllSub ? this.count - 1 : this.count;
					if (this.#planEnd > count) this.fail(`test count(${count}) != plan(${this.#planEnd})`, {
						found: count,
						wanted: this.#planEnd,
						at: this.#planAt,
						stack: ""
					});
				}
				this.debug("set ended=true");
				this.ended = true;
				this.queue.push(EOF);
				this.#process();
			}
			/**
			* The full name of the test, starting with the main script name,
			* and including all parent names.
			*/
			get fullname() {
				const main = (mainScript("TAP") + " " + argvRelative.slice(2).join(" ")).trim();
				const n = [(this.parent ? this.parent.fullname : main === "TAP" ? "TAP" : (0, import___vite_browser_external$89.relative)(cwd, main).replace(/\\/g, "/")).trim()];
				/* c8 ignore start */
				const myName = (this.name || "").trim();
				/* c8 ignore stop */
				if (myName) n.push(myName);
				return n.join(" > ");
			}
			#process() {
				if (this.#processing) return this.debug(" < already processing");
				this.debug("\nPROCESSING(%s)", this.name, this.queue.length);
				this.#processing = true;
				while (!this.#occupied) {
					const p = this.queue.shift();
					if (!p) {
						this.debug("> end of queue");
						break;
					}
					if (p instanceof Base) {
						this.debug("> subtest in queue", p.name);
						this.#processSubtest(p);
					} else if (p === EOF) {
						this.debug(" > EOF", this.name);
						if (!this.#calledOnEOF) {
							this.#calledOnEOF = true;
							this.debug("call onEOF", this.name);
							const eofRet = this.onEOF();
							if (isPromise(eofRet)) {
								this.debug("onEOF is promise");
								this.waitOn(eofRet, (w) => {
									if (w.rejected) {
										this.debug("eofRet reject", w.value);
										this.comment("error thrown in teardown");
										this.threw(w.value);
									}
									this.queue.push(EOF);
									this.#process();
								});
								break;
							}
						}
						this.debug("eof end parser", this.name);
						this.parser.end();
					} else if (p instanceof TestPoint) {
						this.debug(" > TESTPOINT");
						if (p.extra.tapChildBuffer || p.extra.tapChildBuffer === "") {
							this.#writeSubComment(p);
							this.parser.write(p.extra.tapChildBuffer);
						}
						this.emit("res", p.res);
						this.parser.write(p.ok + ++this.#n + p.message);
					} else if (typeof p === "string") {
						this.debug(" > STRING");
						this.parser.write(p);
					} else if (p instanceof Waiter) {
						p.ready = true;
						this.#occupied = p;
						p.finish();
					} else if (typeof p === "function") {
						this.debug(" > FUNCTION");
						const ret = p();
						if (isPromise(ret)) this.waitOn(ret);
					} else if (Array.isArray(p)) {
						this.debug(" > METHOD");
						const m = p.shift();
						const fn = this[m];
						if (typeof fn !== "function") {
							this.debug(" > weird method not found in queue??", m, typeof this[m]);
							continue;
						}
						const ret = fn.call(this, ...p);
						if (isPromise(ret)) {
							ret.then(() => {
								this.#processing = false;
								this.#process();
							}, (er) => {
								this.#processing = false;
								this.threw(er);
							});
							return;
						}
					} else throw new Error("weird thing got in the queue");
				}
				const ow = !!this.#occupied && this.#occupied instanceof Waiter;
				while (!this.#noparallel && !ow && this.pool.size < this.jobs) {
					const p = this.subtests.shift();
					if (!p) break;
					if (!p.buffered) {
						this.#noparallel = true;
						break;
					}
					this.debug("start subtest", p);
					this.activeSubtests.add(p);
					this.pool.add(p);
					this.emit("subtestStart", p);
					if (this.bailedOut) this.#onBufferedEnd(p);
					else {
						/* c8 ignore start */
						p.options.jobId = this.#getJobId(p.options.childId || 0);
						/* c8 ignore stop */
						p.runMain(() => this.#onBufferedEnd(p));
					}
				}
				this.debug("done processing", this.queue, this.#occupied, this.#awaitingEnd);
				this.#processing = false;
				if (!this.#occupied && this.queue.length) this.#process();
				else if (this.idle) {
					this.debug("idle after #process", this.#awaitingEnd, this.#occupied);
					if (this.#awaitingEnd) {
						this.debug("awaited end in process", this.#awaitingEnd);
						this.#end(this.#awaitingEnd === IMPLICIT ? IMPLICIT : void 0);
					}
					this.emit("idle");
				}
			}
			#getJobId(childId = 0) {
				let j = childId % this.jobs;
				const start = j;
				while (this.#jobIds.has(j)) {
					j = (j + 1) % this.jobs;
					/* c8 ignore start */
					if (j === start) return 0;
				}
				this.#jobIds.add(j);
				return j;
			}
			/**
			* True if the test is currently in an idle state
			*/
			get idle() {
				return !this.#processing && queueEmpty(this) && !this.pool.size && !this.subtests.length && !this.#occupied && (this.#planEnd === -1 || this.count === this.#planEnd);
			}
			#onBufferedEnd(p) {
				if (this.ended && this.#endingAll) return;
				this.#jobIds.delete(p.options.jobId || 0);
				p.results = p.results || new FinalResults(true, p.parser);
				p.readyToProcess = true;
				const to = p.options.timeout;
				const dur = to && p.passing() ? Number(import___vite_browser_external$90.hrtime.bigint() - p.start) / 1e6 : null;
				if (dur && to && dur > to) p.timeout();
				else p.setTimeout(0);
				this.debug("%s.#onBufferedEnd", this.name, p.name, p.results.bailout);
				p.options.tapChildBuffer = p.output || "";
				p.options.stack = "";
				if (p.time) p.options.time = p.time;
				if (this.#occupied === p) this.#occupied = null;
				this.pool.delete(p);
				this.activeSubtests.delete(p);
				p.deferred?.resolve(p.results);
				this.emit("subtestEnd", p);
				this.#process();
			}
			#onIndentedEnd(p) {
				if (this.ended && this.#endingAll) return;
				this.debug("onIndentedEnd", p.name);
				this.emit("subtestProcess", p);
				/* c8 ignore start */
				p.results = p.results || new FinalResults(true, p.parser);
				/* c8 ignore stop */
				this.#noparallel = false;
				const sti = this.subtests.indexOf(p);
				if (sti !== -1) this.subtests.splice(sti, 1);
				p.readyToProcess = true;
				p.options.time = p.time;
				const to = p.options.timeout;
				const now = import___vite_browser_external$90.hrtime.bigint();
				const dur = to && p.passing() ? Number(now - p.start) / 1e6 : null;
				if (dur && to && dur > to) p.timeout();
				else p.setTimeout(0);
				this.debug("#onIndentedEnd %s(%s)", this.name, p.name);
				this.#occupied = null;
				this.debug("OIE(%s) >shift into queue", this.name, this.queue);
				p.options.stack = "";
				if (!p.silent || !p.passing()) {
					if (p.silent) p.options.tapChildBuffer = p.output;
					this.#printResult(p.passing(), p.name, p.options, true);
				}
				this.debug("OIE(%s) shifted into queue", this.name, this.queue);
				this.activeSubtests.delete(p);
				p.deferred?.resolve(p.results);
				this.emit("subtestEnd", p);
				this.#process();
			}
			/**
			* The main function that starts a test running. Generally no need
			* to call this directly.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			main(cb) {
				if (typeof this.options.timeout === "number") this.setTimeout(this.options.timeout);
				const done = (er) => {
					this.donePromise = void 0;
					if (er) this.threw(er);
					if (this.results || this.bailedOut) cb();
					else this.ondone = () => {
						super.ondone();
						cb();
					};
				};
				const ret = (() => {
					if (!this.cb) return;
					try {
						return this.cb(this.t || this);
					} catch (er) {
						if (!er || typeof er !== "object") er = {
							error: er,
							at: null
						};
						er.tapCaught = "testFunctionThrow";
						this.threw(er);
					}
				})();
				if (ret && ret.then) {
					this.donePromise = Object.assign(ret, { tapAbortPromise: done });
					ret.then(() => {
						this.debug(" > implicit end for promise?", this.#occupied, this.queue, this.#explicitPlan, this.#awaitingEnd);
						this.#promiseEnded = true;
						if (!this.ended && (!this.#explicitPlan && !this.#awaitingEnd || this.#explicitPlan && this.#awaitingEnd && this.count === this.#planEnd) && !this.#occupied) this.#end(
							/* c8 ignore start */
							this.#awaitingEnd === IMPLICIT ? IMPLICIT : void 0
						);
						else {
							this.debug("await implicit end");
							this.#awaitingEnd = IMPLICIT;
						}
						done();
					}, (er) => {
						if (!er || typeof er !== "object") er = {
							error: er,
							at: null
						};
						er.tapCaught = "returnedPromiseRejection";
						done(er);
					});
				} else done();
				this.debug("MAIN post", this.name);
			}
			#processSubtest(p) {
				this.debug("processSubtest", p.name);
				this.debug(" > subtest");
				this.#occupied = p;
				if (!p.buffered) {
					this.activeSubtests.add(p);
					this.emit("subtestStart", p);
					this.debug(" > subtest indented");
					p.pipe(this.parser, { end: false });
					if (!p.silent) this.#writeSubComment(p);
					this.debug("calling runMain", p.name);
					p.runMain(() => this.#onIndentedEnd(p));
				} else if (p.readyToProcess) {
					this.emit("subtestProcess", p);
					this.debug(" > subtest buffered, finished");
					this.#occupied = null;
					if (!p.passing() || !p.silent) this.#printResult(p.passing(), p.name, p.options, true);
				} else {
					this.#occupied = p;
					this.debug(" > subtest buffered, unfinished", p);
					this.queue.unshift(p);
				}
			}
			/**
			* Parse stdin as the only tap stream (ie, not as a child test)
			* If used, then no other subtests or assertions are allowed.
			*
			* @group Subtest Methods
			*/
			stdinOnly(extra) {
				const stream = extra?.tapStream ?? process.stdin;
				/* c8 ignore start */
				if (!stream) throw new Error("cannot read stdin without stdin stream");
				/* c8 ignore stop */
				if (this.queue.length !== 1 || this.queue[0] !== VERSION || this.#processing || this.results || this.#occupied || this.pool.size || this.subtests.length) throw new Error("Cannot use stdinOnly on a test in progress");
				this.#doingStdinOnly = true;
				this.queue.length = 0;
				this.parser.on("child", (p) => {
					p.root = p;
					const t = new Base({
						name: p.name,
						parent: this,
						parser: p,
						bail: p.bail,
						strict: p.strict,
						omitVersion: p.omitVersion,
						preserveWhitespace: p.preserveWhitespace,
						childId: this.#nextChildId++
					});
					this.emit("subtestAdd", t);
					this.activeSubtests.add(t);
					this.emit("subtestStart", t);
					this.emit("subtestProcess", t);
					p.on("complete", () => {
						t.time = p.time;
						this.activeSubtests.delete(t);
						this.emit("subtestEnd", t);
					});
				});
				stream.pipe(this.parser);
				stream.resume();
			}
			/**
			* Mount a subtest, using this Test object as a harness.
			* Exposed so that it can be used by some builtin plugins, but perhaps
			* the least convenient way imaginable to create subtests. Just use
			* `t.test()` to do that, it's much easier.
			*
			* @group Subtest Methods
			*
			* @internal
			*/
			sub(Class, extra = {}, caller = this.sub) {
				if (this.bailedOut) return Object.assign(Promise.resolve(null), { subtest: null });
				if (this.results || this.ended) {
					const msg = this.#promiseEnded ? "cannot create subtest after parent promise resolves" : this.#explicitEnded ? "subtest after parent test end()" : this.#explicitPlan ? "test count exceeds plan" : "cannot create subtest after parent test ends";
					/* c8 ignore stop */
					const er = new Error(msg);
					Error.captureStackTrace(er, caller);
					this.threw(er);
					return Object.assign(Promise.resolve(null), { subtest: null });
				}
				extra.childId = this.#nextChildId++;
				if (this.shouldSkipChild(extra)) {
					this.currentAssert = this.sub;
					this.pass(extra.name || "", extra);
					return Object.assign(Promise.resolve(null), { subtest: null });
				}
				extra.indent = "    ";
				if (extra.buffered === void 0 && !extra.silent) extra.buffered = this.jobs > 1;
				extra.parent = this;
				if (!extra.at && extra.at !== null) {
					const st = capture$1(80, caller);
					extra.at = st[0];
					extra.stack = st.map((c) => String(c)).join("\n");
				}
				this.#inheritFlags(extra);
				const t = new Class(extra);
				this.queue.push(t);
				this.subtests.push(t);
				this.emit("subtestAdd", t);
				t.on("bailout", (reason) => this.bailout(reason));
				const d = new Deferred();
				t.deferred = d;
				this.#process();
				return Object.assign(d.promise, { subtest: t });
			}
			/**
			* Method called when an unrecoverable error is encountered in a test.
			*
			* Typically, in tests you would not call this, you'd just actually throw
			* an error.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			threw(er, extra, proxy = false) {
				this.debug("TestBase.threw", this.name, er.message);
				if (this.parent && !this.started) {
					this.cb = () => {
						this.threw(er);
						this.end();
					};
					return;
				}
				if (typeof er === "string") er = {
					message: er,
					at: null
				};
				if (this.name && !proxy) er.test = this.name;
				if (!proxy) extra = extraFromError(er, extra);
				this.debug("T.t call Base.threw", this.name, er, extra);
				const ended = !!this.results || this.#explicitPlan && this.count === this.#planEnd;
				/* c8 ignore stop */
				this.parser.ok = false;
				const threwInfo = super.threw(er, extra, proxy, ended);
				if (!ended && threwInfo) {
					const msg = threwInfo.message;
					extra ??= { at: null };
					if (this.parent && extra.test === this.name) delete extra.test;
					if (extra.error === msg) delete extra.error;
					if (!extra.stack && er.stack && typeof er.stack === "string") {
						/* c8 ignore start */
						const f = `${er.name || "Error"}: ${er.message}\n`;
						const st = er.stack.startsWith(f) ? er.stack.substring(f.length) : er.stack;
						/* c8 ignore stop */
						const p = parseStack(st);
						extra.at = p[0] || null;
						extra.stack = p.map((c) => String(c) + "\n").join("");
					}
					if (!extra.at && !extra.stack) extra.at = null;
					this.fail(msg, extra);
					if (this.ended || this.#awaitingEnd) {
						this.ended = false;
						this.#awaitingEnd = false;
						this.end(IMPLICIT);
					}
				}
				if (this.#occupied && this.#occupied instanceof Waiter) {
					this.#occupied.abort(Object.assign(/* @__PURE__ */ new Error("error thrown while awaiting Promise"), { thrown: er }));
					this.#occupied = null;
				}
				if (!proxy) {
					this.#end(IMPLICIT);
					this.#processing = false;
				}
				this.#process();
				/* c8 ignore start */
				this.donePromise?.tapAbortPromise?.();
				/* c8 ignore stop */
			}
			/**
			* Method called when the parser encounters a bail out
			*
			* To listen to bailout events, listen to the
			* {@link @tapjs/core!base.TapBaseEvents#bailout} event:
			*
			* ```ts
			* t.on('bailout', message => {
			*   // test bailed out!
			* })
			* ```
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			onbail(message) {
				super.onbail(message);
				this.#end(IMPLICIT);
				if (!this.parent) this.endAll();
				else throw "bailout";
			}
			/**
			* Called when a test times out or bails out, or the process ends,
			* marking all currently active or queued subtests as incomplete.
			*
			* No need to ever call this directly, exposed so that it can be extended by
			* {@link @tapjs/core!spawn.Spawn} and {@link @tapjs/core!worker.Worker},
			* which have special behaviors that are required when a process hangs
			* indefinitely.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			endAll(sub = false) {
				if (this.bailedOut) return;
				this.#endingAll = true;
				this.#endingAllSub = sub;
				this.#processing = true;
				if (this.#occupied) {
					const p = this.#occupied;
					if (p instanceof Waiter) p.abort(/* @__PURE__ */ new Error("test unfinished"));
					else if (typeof p.endAll === "function") p.endAll(true);
					else p.parser.abort("test unfinished");
					this.#occupied = null;
				} else if (sub) {
					this.#process();
					if (queueEmpty(this) && (this.#planEnd === -1 || this.count < this.#planEnd)) {
						const options = Object.assign({}, this.options);
						options.test = this.name;
						this.fail("test unfinished", options);
					}
				}
				this.donePromise?.tapAbortPromise?.();
				for (let i = 0; i < this.queue.length; i++) {
					const p = this.queue[i];
					if (p instanceof Base && !p.readyToProcess) {
						const msg = `child test left in queue: ${p.name}`;
						delete p.options.skip;
						delete p.options.todo;
						this.queue[i] = new TestPoint(false, msg, p.options);
						this.count++;
					}
				}
				this.#processing = false;
				this.#process();
				this.end(IMPLICIT);
				this.#process();
			}
			/**
			* Return true if the child test represented by the options object
			* should be skipped.  Extended by the `@tapjs/filter` plugin.
			*
			* @internal
			*
			* @group Internal Machinery
			*/
			shouldSkipChild(extra) {
				return !!(extra.skip || extra.todo);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/minimal.js
function init_minimal() {
	return (init_minimal = __esmMin((() => {
		init_test_base();
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/get-exclude.js
var defaultExclude, parseExclude, proc, getExclude;
function init_get_exclude() {
	return (init_get_exclude = __esmMin((() => {
		defaultExclude = /(^|[\\\/])(node_modules|\.tap|tap-testdir-.*?|tap-snapshots|tests?|[^\\\/]+\.test\.([cm]?[jt]s|[jt]sx?)|__tests?__)([\\\/]|$)/i;
		parseExclude = (src) => {
			if (!src) return;
			const parsed = src.match(/^\/(.*)\/([a-z]*)$/);
			if (parsed) try {
				return new RegExp(parsed[1], parsed[2]);
			} catch (e) {}
		};
		proc = process;
		getExclude = (k, useDefault = true) => {
			const src = proc.env[k];
			const exclude = parseExclude(src) || (useDefault ? defaultExclude : /$./);
			proc.env[k] = String(exclude);
			return exclude;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/node-options-to-argv@1.0.0/node_modules/node-options-to-argv/dist/esm/index.js
var argvToNodeOptions, nodeOptionsToArgv;
function init_esm$6() {
	return (init_esm$6 = __esmMin((() => {
		argvToNodeOptions = (argv) => argv.map((o) => `"${o.replace(/"/g, "\\\"")}"`).join(" ");
		nodeOptionsToArgv = (no) => {
			if (!no) return [];
			const argv = [];
			let escaping = false;
			let inquote = false;
			let tokStart = 0;
			let tok = "";
			for (let i = 0; i < no.length; i++) switch (no.charAt(i)) {
				case "\"":
					if (escaping) {
						tok += no.slice(tokStart, i - 1) + "\"";
						tokStart = i + 1;
						escaping = false;
					} else if (inquote) {
						tok += no.slice(tokStart, i);
						tokStart = i + 1;
						inquote = false;
					} else {
						inquote = true;
						tok += no.slice(tokStart, i);
						tokStart = i + 1;
					}
					continue;
				case "\\":
					if (inquote) escaping = true;
					continue;
				case " ":
					if (inquote) continue;
					tok += no.slice(tokStart, i);
					tokStart = i + 1;
					argv.push(tok);
					tok = "";
					continue;
				default:
					escaping = false;
					continue;
			}
			if (inquote) return [];
			tok += no.slice(tokStart);
			argv.push(tok);
			return argv;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/get-import-meta-url.js
var getImportMetaURL;
function init_get_import_meta_url() {
	return (init_get_import_meta_url = __esmMin((() => {
		getImportMetaURL = (target) => String(new URL(target, import.meta.url));
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/loader-paths.js
var import___vite_browser_external$86, import___vite_browser_external$87, legacyLoader, importLoader, legacyLoaderPath, importLoaderPath, legacyMatch, importMatch;
function init_loader_paths() {
	return (init_loader_paths = __esmMin((() => {
		import___vite_browser_external$86 = require___vite_browser_external();
		init_get_import_meta_url();
		import___vite_browser_external$87 = require___vite_browser_external();
		legacyLoader = getImportMetaURL("../esm/loader-legacy.mjs");
		importLoader = getImportMetaURL("../esm/import.mjs");
		legacyLoaderPath = (0, import___vite_browser_external$87.fileURLToPath)(legacyLoader);
		importLoaderPath = (0, import___vite_browser_external$87.fileURLToPath)(importLoader);
		legacyMatch = (p) => {
			const d = p.startsWith("file://") ? (0, import___vite_browser_external$87.fileURLToPath)(p) : decodeURIComponent(p);
			return d === "@tapjs/processinfo/loader" || p === legacyLoader || (0, import___vite_browser_external$86.resolve)(d) === legacyLoaderPath;
		};
		importMatch = (p) => {
			const d = p.startsWith("file://") ? (0, import___vite_browser_external$87.fileURLToPath)(p) : decodeURIComponent(p);
			return d === "@tapjs/processinfo/import" || p === importLoader || (0, import___vite_browser_external$86.resolve)(d) === importLoaderPath;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/node-options-env.js
var import___vite_browser_external$85, getKeyValue, useImport, hasLoader, rmLoader, addLoader, addIgnoreLoadersWarning, nodeOptionsEnv;
function init_node_options_env() {
	return (init_node_options_env = __esmMin((() => {
		init_esm$6();
		init_loader_paths();
		import___vite_browser_external$85 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		getKeyValue = (args, i) => {
			const arg = args[i];
			/* c8 ignore start */
			if (typeof arg !== "string") throw new Error("invalid arg");
			/* c8 ignore stop */
			if (arg.includes("=")) {
				const [k, ...rest] = arg.split("=");
				return [
					true,
					k,
					rest.join("=")
				];
			} else if (i < args.length - 1) return [
				false,
				arg,
				args[i + 1]
			];
			else return [
				false,
				arg,
				void 0
			];
		};
		useImport = !!import___vite_browser_external$85.default.register;
		hasLoader = (args) => {
			for (let i = 0; i < args.length; i++) {
				const arg = args[i];
				/* c8 ignore start */
				if (typeof arg !== "string") throw new Error("invalid arg");
				/* c8 ignore stop */
				if (!arg.startsWith("--") || arg === "--") break;
				const [eq, k, v] = getKeyValue(args, i);
				if (!v) continue;
				if (!eq) i++;
				if ((k === "--experimental-loader" || k === "--loader") && legacyMatch(v)) return true;
				if (k === "--import" && importMatch(v)) return true;
			}
			return false;
		};
		rmLoader = (args) => {
			const doNotWantKeys = [
				"--experimental-loader",
				"--loader",
				"--import"
			];
			const result = [];
			let doubledash = false;
			for (let i = 0; i < args.length; i++) {
				const arg = args[i];
				/* c8 ignore start */
				if (typeof arg !== "string") throw new Error("invalid arg");
				/* c8 ignore stop */
				if (!arg.startsWith("--") || doubledash) {
					result.push(arg);
					continue;
				}
				if (arg === "--") {
					result.push(arg);
					doubledash = true;
					continue;
				}
				const [eq, k, v] = getKeyValue(args, i);
				if (!v) {
					result.push(arg);
					continue;
				}
				if (!eq) i++;
				if (doNotWantKeys.includes(k) && (importMatch(v) || legacyMatch(v))) continue;
				result.push(arg);
				const next = args[i];
				if (!eq && typeof next === "string") result.push(next);
			}
			return result;
		};
		addLoader = (args) => {
			const addKey = useImport ? "--import" : "--loader";
			const addValue = useImport ? importLoader : legacyLoader;
			const doNotWantKeys = ["--experimental-loader", useImport ? "--loader" : "--import"];
			const test = useImport ? importMatch : legacyMatch;
			const result = [];
			let doubledash = false;
			let found = false;
			for (let i = 0; i < args.length; i++) {
				const arg = args[i];
				/* c8 ignore start */
				if (typeof arg !== "string") throw new Error("invalid arg");
				/* c8 ignore stop */
				if (!arg.startsWith("--") || doubledash) {
					result.push(arg);
					continue;
				}
				if (arg === "--") {
					result.push(arg);
					doubledash = true;
					continue;
				}
				const [eq, k, v] = getKeyValue(args, i);
				if (!v) {
					result.push(arg);
					continue;
				}
				if (!eq) i++;
				if (doNotWantKeys.includes(k) && (importMatch(v) || legacyMatch(v))) continue;
				if (k === addKey && test(v)) {
					if (found) continue;
					found = true;
					result.push(arg);
					const next = args[i];
					if (!eq && typeof next === "string") result.push(next);
				} else {
					result.push(arg);
					const next = args[i];
					if (!eq && typeof next === "string") result.push(next);
					continue;
				}
			}
			if (!found) result.push(`${addKey}=${addValue}`);
			return !useImport ? addIgnoreLoadersWarning(result) : result;
		};
		addIgnoreLoadersWarning = (args) => args.includes("--no-warnings") || args.includes("--no-warnings=ExperimentalLoader") ? args : args.concat("--no-warnings");
		nodeOptionsEnv = (env, args) => {
			const no = nodeOptionsToArgv(env.NODE_OPTIONS);
			return argvToNodeOptions(hasLoader(args) ? rmLoader(no) : addLoader(no));
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/spawn-opts.js
var p$2, spawnOpts;
function init_spawn_opts() {
	return (init_spawn_opts = __esmMin((() => {
		init_node_options_env();
		p$2 = process;
		spawnOpts = (options, exclude, args) => {
			const { externalID, ...rest } = options;
			const env = { ...options.env || p$2.env };
			const a = [
				...options.execArgv ?? [],
				...args ?? [],
				...options.args ?? []
			];
			env.NODE_OPTIONS = nodeOptionsEnv(env, a);
			if (externalID) env._TAPJS_PROCESSINFO_EXTERNAL_ID_ = externalID;
			if (exclude) env._TAPJS_PROCESSINFO_EXCLUDE_ = String(exclude);
			return {
				...rest,
				env
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/child_process.js
function spawn$1(cmd, args, options) {
	if (isNotArray(args)) {
		options = args;
		args = [];
	}
	return (0, import___vite_browser_external$84.spawn)(cmd, args || [], spawnOpts(options || {}, getExclude(k$3), args));
}
function spawnSync(cmd, args, options) {
	if (isNotArray(args)) {
		options = args;
		args = [];
	}
	return (0, import___vite_browser_external$84.spawnSync)(cmd, args || [], spawnOpts(options || {}, getExclude(k$3), args));
}
function exec(...args) {
	const [cmd, options, callback] = args;
	if (typeof options === "function") return (0, import___vite_browser_external$84.exec)(cmd, spawnOpts({}, getExclude(k$3), []), options);
	else if (!options) return (0, import___vite_browser_external$84.exec)(cmd, spawnOpts({}, getExclude(k$3), []), callback);
	return (0, import___vite_browser_external$84.exec)(cmd, spawnOpts(options, getExclude(k$3), []), callback);
}
function execSync(cmd, options) {
	return (0, import___vite_browser_external$84.execSync)(cmd, spawnOpts(options || {}, getExclude(k$3)));
}
function execFile(file, ...execFileArgs) {
	let args = [];
	let options = {};
	let callback = void 0;
	for (const arg of execFileArgs) if (Array.isArray(arg)) args = arg;
	else if (arg && typeof arg === "object" && isNotArray(arg)) options = arg;
	else if (typeof arg === "function") callback = arg;
	return (0, import___vite_browser_external$84.execFile)(file, args, spawnOpts(options, getExclude(k$3), args), callback);
}
function execFileSync(file, args, options) {
	if (args && typeof args === "object" && isNotArray(args)) {
		options = args;
		args = [];
	}
	return (0, import___vite_browser_external$84.execFileSync)(file, args || [], spawnOpts(options || {}, getExclude(k$3), args));
}
function fork(modulePath, args, options) {
	if (isNotArray(args)) {
		options = args;
		args = [];
	}
	return (0, import___vite_browser_external$84.fork)(modulePath, args, spawnOpts(options || {}, getExclude(k$3), args));
}
var import___vite_browser_external$84, promisify, customPromisify, k$3, isNotArray;
function init_child_process() {
	return (init_child_process = __esmMin((() => {
		import___vite_browser_external$84 = require___vite_browser_external();
		init_get_exclude();
		init_spawn_opts();
		promisify = Symbol.for("nodejs.util.promisify.custom");
		customPromisify = (e) => e[promisify] || e.__promisify__;
		k$3 = "_TAPJS_PROCESSINFO_EXCLUDE_";
		isNotArray = (o) => !!o && typeof o === "object" && !Array.isArray(o);
		(function(exec) {
			function __promisify__(command, options) {
				return customPromisify(import___vite_browser_external$84.exec)(command, spawnOpts(options || {}, getExclude(k$3)));
			}
			exec.__promisify__ = __promisify__;
			Object.assign(exec, { [promisify]: __promisify__ });
			/* c8 ignore start */
		})(exec || (exec = {}));
		(function(execFile) {
			function __promisify__(file, args, options) {
				if (!!args && typeof args === "object" && isNotArray(args)) {
					options = args;
					args = [];
				}
				return customPromisify(import___vite_browser_external$84.execFile)(file, spawnOpts(options || {}, getExclude(k$3), args));
			}
			execFile.__promisify__ = __promisify__;
			Object.assign(execFile, { [promisify]: __promisify__ });
			/* c8 ignore start */
		})(execFile || (execFile = {}));
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/process-info-node.js
var ProcessInfoNode;
function init_process_info_node() {
	return (init_process_info_node = __esmMin((() => {
		ProcessInfoNode = class ProcessInfoNode {
			date;
			argv;
			execArgv;
			NODE_OPTIONS;
			cwd;
			pid;
			ppid;
			uuid;
			code;
			signal;
			runtime;
			globalsAdded;
			files = [];
			sources = Object.create(null);
			parent = null;
			root = null;
			children = null;
			descendants = null;
			externalID = null;
			#data;
			constructor(data) {
				this.#data = data;
				Object.assign(this, data);
			}
			toJSON() {
				return Object.fromEntries(Object.entries(this).filter(([_, val]) => val !== null && val !== void 0).map(([key, val]) => val instanceof ProcessInfoNode ? [key, val.uuid] : key === "children" || key === "descendants" ? [key, [...val].map((c) => c.uuid)] : [key, val]));
			}
			link(db) {
				db.uuids.set(this.uuid, this);
				if (this.#data.parent) this.parent = db.uuids.get(this.#data.parent) || this.parent;
				if (this.#data.root) this.root = db.uuids.get(this.#data.root) ?? this.root;
				if (this.parent === null) {
					this.root = this;
					const pendingRoot = db.pendingRoot.get(this.uuid);
					if (pendingRoot) {
						this.descendants = pendingRoot;
						for (const n of pendingRoot) n.root = this;
						db.pendingRoot.delete(this.uuid);
					}
					db.roots.add(this);
				} else if (typeof this.root === "string") {
					const pendingRoot = db.pendingRoot.get(this.root);
					if (pendingRoot) pendingRoot.add(this);
					else db.pendingRoot.set(this.root, /* @__PURE__ */ new Set([this]));
				} else if (this.root) {
					this.root.descendants ??= /* @__PURE__ */ new Set();
					this.root.descendants.add(this);
				}
				if (typeof this.parent === "string") {
					const pendingParent = db.pendingParent.get(this.parent);
					if (pendingParent) pendingParent.add(this);
					else db.pendingParent.set(this.parent, /* @__PURE__ */ new Set([this]));
				} else if (this.parent) {
					if (!this.parent.children) this.parent.children = /* @__PURE__ */ new Set([this]);
					else this.parent.children.add(this);
				}
				const pendingParent = db.pendingParent.get(this.uuid);
				if (pendingParent) {
					this.children = pendingParent;
					for (const n of this.children) n.parent = this;
					db.pendingParent.delete(this.uuid);
				}
				for (const f of this.files) {
					const files = db.files.get(f);
					if (!files) db.files.set(f, /* @__PURE__ */ new Set([this]));
					else files.add(this);
				}
				if (this.externalID) {
					const e = db.externalIDs.get(this.externalID);
					if (e && Date.parse(e.date) > Date.parse(this.date)) return;
					db.externalIDs.set(this.externalID, this);
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/json-file.js
var import___vite_browser_external$82, import___vite_browser_external$83, safeJSONSync, safeJSON;
function init_json_file() {
	return (init_json_file = __esmMin((() => {
		import___vite_browser_external$82 = require___vite_browser_external();
		import___vite_browser_external$83 = require___vite_browser_external();
		safeJSONSync = (f) => {
			try {
				return JSON.parse((0, import___vite_browser_external$82.readFileSync)(f, "utf8"));
			} catch (e) {
				return {};
			}
		};
		safeJSON = (f) => (0, import___vite_browser_external$83.readFile)(f, "utf8").then((d) => JSON.parse(d)).catch(() => ({}));
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+processinfo@3.1.12/node_modules/@tapjs/processinfo/dist/esm/index.js
var import___vite_browser_external$79, import___vite_browser_external$80, import___vite_browser_external$81, p$1, tryStat, ProcessInfo;
function init_esm$7() {
	return (init_esm$7 = __esmMin((() => {
		init_child_process();
		init_process_info_node();
		import___vite_browser_external$79 = require___vite_browser_external();
		import___vite_browser_external$80 = require___vite_browser_external();
		import___vite_browser_external$81 = require___vite_browser_external();
		init_get_exclude();
		init_json_file();
		p$1 = process;
		tryStat = async (f, stats) => {
			stats.set(f, await (0, import___vite_browser_external$80.stat)(f).catch(() => null));
		};
		ProcessInfo = class ProcessInfo {
			dir;
			exclude;
			roots = /* @__PURE__ */ new Set();
			uuids = /* @__PURE__ */ new Map();
			files = /* @__PURE__ */ new Map();
			pendingRoot = /* @__PURE__ */ new Map();
			pendingParent = /* @__PURE__ */ new Map();
			externalIDs = /* @__PURE__ */ new Map();
			static async load({ dir = (0, import___vite_browser_external$81.resolve)(p$1.cwd(), ".tap/processinfo"), exclude = /(^|\\|\/)node_modules(\\|\/|$)/ }) {
				const pi = new ProcessInfo({
					dir,
					exclude
				});
				await pi.load();
				return pi;
			}
			static loadSync({ dir = (0, import___vite_browser_external$81.resolve)(p$1.cwd(), ".tap/processinfo"), exclude = /(^|\\|\/)node_modules(\\|\/|$)/ }) {
				const pi = new ProcessInfo({
					dir,
					exclude
				});
				pi.loadSync();
				return pi;
			}
			constructor({ dir = (0, import___vite_browser_external$81.resolve)(p$1.cwd(), ".tap/processinfo"), exclude = /(^|\\|\/)node_modules(\\|\/|$)/ } = {}) {
				this.dir = dir;
				this.exclude = exclude;
			}
			clear() {
				this.roots.clear();
				this.files.clear();
				this.uuids.clear();
				this.externalIDs.clear();
			}
			async save() {
				await (0, import___vite_browser_external$80.mkdir)(this.dir, { recursive: true });
				const writes = [];
				for (const [uuid, info] of this.uuids.entries()) {
					const f = `${this.dir}/${uuid}.json`;
					writes.push((0, import___vite_browser_external$80.writeFile)(f, JSON.stringify(info) + "\n", "utf8"));
				}
				await Promise.all(writes);
			}
			async saveSync() {
				(0, import___vite_browser_external$79.mkdirSync)(this.dir, { recursive: true });
				for (const [uuid, info] of this.uuids.entries()) {
					const f = `${this.dir}/${uuid}.json`;
					(0, import___vite_browser_external$79.writeFileSync)(f, JSON.stringify(info) + "\n", "utf8");
				}
			}
			async erase() {
				this.clear();
				await (0, import___vite_browser_external$80.rm)(this.dir, { recursive: true });
			}
			eraseSync() {
				this.clear();
				(0, import___vite_browser_external$79.rmSync)(this.dir, { recursive: true });
			}
			async load() {
				const promises = [];
				for (const entry of await (0, import___vite_browser_external$80.readdir)(this.dir).catch(() => [])) {
					const uuid = (0, import___vite_browser_external$81.basename)(entry, ".json");
					if (this.uuids.has(uuid)) continue;
					const f = (0, import___vite_browser_external$81.resolve)(this.dir, entry);
					promises.push(safeJSON(f).then((data) => {
						if (!data.uuid || data.uuid !== uuid) return;
						new ProcessInfoNode(data).link(this);
					}));
				}
				await Promise.all(promises);
				return this;
			}
			loadSync() {
				let entries;
				try {
					entries = (0, import___vite_browser_external$79.readdirSync)(this.dir);
				} catch (_) {
					entries = [];
				}
				for (const entry of entries) {
					const uuid = (0, import___vite_browser_external$81.basename)(entry, ".json");
					if (this.uuids.has(uuid)) continue;
					const f = (0, import___vite_browser_external$81.resolve)(this.dir, entry);
					const data = safeJSONSync(f);
					if (!data.uuid || data.uuid !== uuid) continue;
					new ProcessInfoNode(data).link(this);
				}
				return this;
			}
			#statFiles(node, stats, exclude) {
				const promises = [];
				for (const f of node.files) {
					if (exclude.test(f)) continue;
					/* c8 ignore start */
					if (stats.has(f)) continue;
					/* c8 ignore stop */
					promises.push(tryStat(f, stats));
					const src = node.sources[f];
					if (src) for (const s of src) {
						/* c8 ignore start */
						if (stats.has(s)) continue;
						/* c8 ignore stop */
						promises.push(tryStat(s, stats));
					}
				}
				for (const c of node.descendants ?? []) promises.push(...this.#statFiles(c, stats, exclude));
				return promises;
			}
			#hasNewerFiles(node, stats, exclude) {
				const p = Date.parse(node.date);
				for (const f of node.files) {
					if (exclude.test(f)) continue;
					const st = stats.get(f);
					if (!st) return true;
					if (!(Number(st.mtime) > p)) continue;
					const src = node.sources[f];
					if (!src?.length) return true;
					else for (const s of src) {
						const sst = stats.get(s);
						if (!sst || Number(sst.mtime) > p) return true;
					}
				}
				for (const c of node.descendants ?? []) if (this.#hasNewerFiles(c, stats, exclude)) return true;
				return false;
			}
			/**
			* Get a subset of this.externalIDs where one or more of the
			* files have changed since the date on the node.
			*/
			async externalIDsChanged(filter = () => true) {
				const exclude = getExclude("_TAPJS_PROCESSINFO_EXCLUDE_", false);
				const changed = /* @__PURE__ */ new Map();
				const promises = [];
				const stats = /* @__PURE__ */ new Map();
				for (const [id, node] of this.externalIDs.entries()) {
					if (!filter(id, node)) continue;
					promises.push(...this.#statFiles(node, stats, exclude));
				}
				await Promise.all(promises);
				for (const [id, node] of this.externalIDs.entries()) if (filter(id, node) && this.#hasNewerFiles(node, stats, exclude)) changed.set(id, node);
				return changed;
			}
			static get Node() {
				return ProcessInfoNode;
			}
			static get ProcessInfo() {
				return ProcessInfo;
			}
			static get spawn() {
				return spawn$1;
			}
			static get spawnSync() {
				return spawnSync;
			}
			static get exec() {
				return exec;
			}
			static get execSync() {
				return execSync;
			}
			static get execFile() {
				return execFile;
			}
			static get execFileSync() {
				return execFileSync;
			}
			static get fork() {
				return fork;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/throw-to-parser.js
var throwToParser;
function init_throw_to_parser() {
	return (init_throw_to_parser = __esmMin((() => {
		init_diags();
		throwToParser = (parser, extra) => {
			if (!extra) return;
			parser.write(`not ok ${parser.pointsSeen.size + 1} - ${extra.message || "unhandled error"}\n${diags(extra)}`);
			if (parser.planEnd === -1) parser.write(`\n1..${parser.pointsSeen.size}\n`);
			parser.end();
			return extra;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/spawn.js
var import___vite_browser_external$77, import___vite_browser_external$78, hasStdout, Spawn;
function init_spawn() {
	return (init_spawn = __esmMin((() => {
		init_base$1();
		init_esm$7();
		import___vite_browser_external$77 = require___vite_browser_external();
		import___vite_browser_external$78 = require___vite_browser_external();
		init_throw_to_parser();
		hasStdout = (p) => !!p.stdout;
		Spawn = class Spawn extends Base {
			cwd;
			command;
			args;
			stdio;
			env;
			proc = null;
			cb = null;
			externalID;
			#childKey = String(Math.random());
			#timedOut;
			#childId;
			constructor(options) {
				const command = options.command;
				if (!command) throw new TypeError("no command provided for t.spawn()");
				const cwd = typeof options.cwd === "string" ? options.cwd : process.cwd();
				const args = options.args || [];
				options.name = options.name || Spawn.procName(cwd, command, args);
				super(options);
				this.externalID = options.externalID;
				this.cwd = cwd;
				this.command = command;
				this.args = args;
				if (options.stdio) {
					if (typeof options.stdio === "string") this.stdio = [
						options.stdio,
						"pipe",
						options.stdio,
						"ipc"
					];
					else {
						const [stdin, _, stderr] = options.stdio;
						/* c8 ignore start */
						if (stdin === "ipc" || stderr === "ipc") throw new Error("cannot spawn subtest with ipc in stdin or stderr");
						/* c8 ignore stop */
						this.stdio = [
							stdin,
							"pipe",
							stderr,
							"ipc"
						];
					}
				} else this.stdio = [
					0,
					"pipe",
					2,
					"ipc"
				];
				const env = options.env || {};
				this.#childId = String(options.childId || env.TAP_CHILD_ID || "0");
				this.env = {
					...env,
					TAP_CHILD_ID: this.#childId,
					TAP: "1",
					TAP_BAIL: this.bail ? "1" : "0",
					TAP_CHILD_KEY: this.#childKey
				};
			}
			endAll() {
				if (this.proc) {
					this.proc.kill("SIGKILL");
					this.parser.abort("test unfinished");
				}
				this.#callCb();
			}
			#callCb() {
				if (this.cb) this.cb();
				this.cb = null;
			}
			main(cb) {
				this.cb = cb;
				this.setTimeout(this.options.timeout || 0);
				this.parser.on("comment", (c) => {
					const tomatch = c.match(/# timeout=([0-9]+)\n$/);
					if (tomatch) this.setTimeout(+tomatch[1]);
				});
				this.env.TAP_JOB_ID = String(this.options.jobId || 0);
				const options = {
					cwd: this.cwd,
					env: this.env,
					stdio: this.stdio,
					externalID: this.externalID
				};
				this.parent?.emit("spawn", this);
				this.emit("preprocess", options);
				const proc = this.proc = ProcessInfo.spawn(this.command, this.args, options);
				/* c8 ignore start */
				if (!hasStdout(proc)) return this.threw("failed to open child process stdout", this.options);
				/* c8 ignore stop */
				proc.stdout.pipe(this.parser);
				proc.on("message", (msg) => {
					const m = msg;
					if (!!msg && typeof msg === "object" && m.key === this.#childKey && m.child === this.#childId) {
						this.setTimeout(m.setTimeout);
						return;
					}
					this.comment(...Array.isArray(msg) ? msg : [msg]);
				});
				proc.on("close", (code, signal) => {
					this.#onprocclose(code, signal);
				});
				proc.on("error", (er) => this.threw(er));
				this.emit("process", proc);
			}
			comment(...args) {
				const message = ("# " + (0, import___vite_browser_external$78.format)(...args).split(/\r?\n/).join("\n# ")).trim() + "\n";
				/* c8 ignore start */
				if (this.parser.results) {
					if (this.parent && !this.parent.results) this.parent.parser.write(message);
					else console.log(message.trimEnd());
				} else
 /* c8 ignore stop */
				this.parser.write(message);
			}
			#onprocclose(code, signal) {
				this.options.exitCode = this.options.exitCode || code;
				this.options.signal = this.options.signal || signal;
				if (this.#timedOut) super.timeout(this.#timedOut);
				this.debug("SPAWN close %j %s", code, signal);
				if (this.results && this.results.plan && this.results.plan.skipAll && !code && !signal) this.options.skip = this.results.plan.skipReason || "no tests found";
				if (code || signal) {
					if (this.results) this.results.ok = false;
					this.parser.ok = false;
				}
				return this.#callCb();
			}
			timeout(options = { expired: this.name }) {
				this.#timedOut = options;
				const proc = this.proc;
				if (proc) {
					try {
						proc.send({
							tapAbort: "timeout",
							key: this.#childKey,
							child: this.#childId
						}, () => {});
					} catch {}
					/* c8 ignore stop */
					/* c8 ignore start */
					const t = setTimeout(() => {
						try {
							proc.kill("SIGALRM");
						} catch (er) {}
						const t = setTimeout(() => {
							const { signal, exitCode } = this.options;
							if (!signal && exitCode === void 0) proc.kill("SIGKILL");
						}, 500);
						if (t.unref) t.unref();
						proc.once("close", () => clearTimeout(t));
					}, 500);
					if (t.unref) t.unref();
					proc.once("close", () => clearTimeout(t));
				}
			}
			threw(er, extra) {
				return throwToParser(this.parser, super.threw(er, extra));
			}
			static procName(cwd, command, args) {
				return (command === process.execPath ? (0, import___vite_browser_external$77.basename)(process.execPath) + " " + args.map((a) => a.indexOf(cwd) === 0 ? "./" + a.substring(cwd.length + 1).replace(/\\/g, "/") : a).join(" ").trim() : command + " " + args.join(" ")).replace(/\\/g, "/");
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/tap-file.js
var import___vite_browser_external$75, import___vite_browser_external$76, TapFile;
function init_tap_file() {
	return (init_tap_file = __esmMin((() => {
		import___vite_browser_external$75 = require___vite_browser_external();
		import___vite_browser_external$76 = require___vite_browser_external();
		init_base$1();
		init_proc();
		init_throw_to_parser();
		TapFile = class TapFile extends Base {
			caughtName = "tapFileError";
			emitName = "tapFile";
			cwd;
			filename;
			tapStream;
			constructor(options) {
				const { filename, tapStream, cwd: cwd$2 = cwd } = options;
				const name = TapFile.getName(options.name, filename, cwd$2);
				super({
					...options,
					name
				});
				this.filename = filename;
				this.cwd = cwd$2;
				this.tapStream = tapStream;
				this.tapStream?.pause();
			}
			static getName(name, filename, cwd$3 = cwd) {
				if (name) return name;
				if (!filename) return "file input";
				const rel = (0, import___vite_browser_external$76.relative)(cwd$3, filename);
				return (rel.startsWith(".." + import___vite_browser_external$76.sep) ? filename : rel).replace(/\.tap$/, "");
			}
			main(cb) {
				const { tapStream, filename } = this;
				if (filename && !tapStream) this.tapStream = (0, import___vite_browser_external$75.createReadStream)(filename);
				else if (!this.tapStream) throw new Error("either tapStream or filename must be provided");
				this.tapStream.on("error", (er) => {
					er.tapCaught = this.caughtName;
					this.threw(er);
				});
				if (this.options.timeout) this.setTimeout(this.options.timeout);
				const s = this.tapStream;
				s.pipe(this.parser);
				if (this.parent) this.parent.emit(this.emitName, this);
				s.once("end", cb);
				s.once("error", cb);
				this.tapStream.resume();
			}
			threw(er, extra) {
				return throwToParser(this.parser, super.threw(er, extra));
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/stdin.js
var Stdin;
function init_stdin() {
	return (init_stdin = __esmMin((() => {
		init_tap_file();
		Stdin = class extends TapFile {
			caughtName = "stdinError";
			emitName = "stdin";
			constructor(options) {
				super({
					tapStream: process.stdin,
					name: "/dev/stdin",
					...options,
					filename: "/dev/stdin"
				});
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/tap-dir.js
var import___vite_browser_external$73, import___vite_browser_external$74, u$1;
function init_tap_dir() {
	return (init_tap_dir = __esmMin((() => {
		import___vite_browser_external$73 = require___vite_browser_external();
		import___vite_browser_external$74 = require___vite_browser_external();
		u$1 = (0, import___vite_browser_external$73.dirname)((0, import___vite_browser_external$73.dirname)((0, import___vite_browser_external$74.fileURLToPath)(import.meta.url)));
		(0, import___vite_browser_external$73.basename)(u$1) === "dist" && (0, import___vite_browser_external$73.dirname)(u$1);
	})))();
}
/* c8 ignore stop */
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/use-sync-hooks.js
var import___vite_browser_external$72, getNodeVersion, nodeVersion;
function init_use_sync_hooks() {
	return (init_use_sync_hooks = __esmMin((() => {
		import___vite_browser_external$72 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		getNodeVersion = (v) => {
			/* c8 ignore start */
			const [major = 0, minor = 0, patch = 0] = v.replace(/^v/, "").split(".").map((n) => parseInt(n, 10));
			/* c8 ignore stop */
			return [
				major,
				minor,
				patch
			];
		};
		nodeVersion = (min) => {
			const nv = getNodeVersion(String(globalThis.process?.version));
			return nv[0] > min[0] || nv[0] === min[0] && nv[1] > min[1] || nv[0] === min[0] && nv[1] === min[1] && nv[2] >= min[2];
		};
		import___vite_browser_external$72.registerHooks && nodeVersion([
			24,
			13,
			1
		]) && import___vite_browser_external$72.registerHooks;
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/worker.js
var import___vite_browser_external$70, import___vite_browser_external$71, Worker;
function init_worker() {
	return (init_worker = __esmMin((() => {
		init_base$1();
		init_proc();
		import___vite_browser_external$70 = require___vite_browser_external();
		import___vite_browser_external$71 = require___vite_browser_external();
		init_throw_to_parser();
		Worker = class Worker extends Base {
			eval;
			filename;
			cb;
			worker = null;
			#childId;
			env;
			#childKey = String(Math.random());
			#timedOut;
			#workerEnded = false;
			constructor(options) {
				const { filename } = options;
				if (!filename) throw new TypeError("no filename provided for t.worker()");
				options.name = options.name || Worker.procName(filename, !!options.eval);
				super(options);
				this.#childId = String(options.childId || env.TAP_CHILD_ID || "1");
				this.filename = filename;
				this.eval = !!options.eval;
				this.env = {
					...options.env || env,
					TAP: "1",
					TAP_CHILD_ID: this.#childId,
					TAP_BAIL: this.bail ? "1" : "0",
					TAP_CHILD_KEY: this.#childKey
				};
				this.bail = !!options.bail;
			}
			main(cb) {
				this.cb = cb;
				this.setTimeout(this.options.timeout || 0);
				this.parser.on("comment", (c) => {
					const tomatch = c.match(/# timeout=([0-9]+)\n$/);
					if (tomatch) this.setTimeout(+tomatch[1]);
				});
				this.parent?.emit("worker", this);
				const options = {
					...this.options,
					eval: this.eval,
					stdout: true,
					env: this.env
				};
				this.emit("preprocess", options);
				this.worker = new import___vite_browser_external$71.Worker(this.filename, options);
				this.worker.stdout.pipe(this.parser);
				this.worker.on("error", (e) => this.threw(e));
				this.worker.on("exit", () => this.#onworkerexit());
				this.worker.on("message", (msg) => {
					const m = msg;
					if (m && m.key === this.#childKey && m.child === this.#childId) {
						this.setTimeout(m.setTimeout);
						return;
					}
					this.comment(...Array.isArray(msg) ? msg : [msg]);
				});
				this.emit("process", this.worker);
			}
			threw(er, extra) {
				return throwToParser(this.parser, super.threw(er, extra));
			}
			#onworkerexit() {
				this.#workerEnded = true;
				if (this.results) this.#callCb();
			}
			timeout(options = { expired: this.name }) {
				this.#timedOut = options;
				const worker = this.worker;
				if (worker) {
					try {
						worker.postMessage({
							tapAbort: "timeout",
							key: this.#childKey,
							child: this.childId
						});
					} catch {}
					const t = setTimeout(() => {
						try {
							worker.terminate();
						} catch (er) {}
					}, 500);
					if (t.unref) t.unref();
				}
			}
			oncomplete(results) {
				this.results = results;
				if (this.#workerEnded) this.#callCb();
			}
			#callCb() {
				if (this.#timedOut) super.timeout(this.#timedOut);
				const { results } = this;
				/* c8 ignore start */
				if (!results) throw new Error("worker calling cb before parser ended??");
				/* c8 ignore stop */
				if (results.plan && results.plan.skipAll) this.options.skip = results.plan.skipReason || true;
				super.oncomplete(results);
				const { cb } = this;
				/* c8 ignore start */
				if (!cb) throw new Error("tap worker finished before receiving cb??");
				/* c8 ignore stop */
				cb();
			}
			comment(...args) {
				const message = ("# " + (0, import___vite_browser_external$70.format)(...args).split(/\r?\n/).join("\n# ")).trim() + "\n";
				/* c8 ignore start */
				if (this.parser.results) {
					if (this.parent && !this.parent.results) this.parent.parser.write(message);
					else console.log(message.trimEnd());
				} else
 /* c8 ignore stop */
				this.parser.write(message);
			}
			endAll() {
				if (this.worker) {
					this.parser.abort("test unfinished");
					this.worker.terminate();
				}
			}
			static procName(filename, ev) {
				const pref = "<worker> node";
				if (ev) return `${pref} -e <inline code>`;
				if (filename.indexOf(cwd) === 0) filename = "./" + filename.substring(cwd.length + 1);
				filename = filename.replace(/\\/g, "/");
				return `${pref} ${filename}`;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+after@3.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/after/dist/esm/index.js
var After, plugin$15;
function init_esm$8() {
	return (init_esm$8 = __esmMin((() => {
		init_esm$5();
		After = class {
			#t;
			#onTeardown = [];
			#didOnEOF = false;
			constructor(t) {
				this.#t = t;
			}
			/**
			* Alias for {@link @tapjs/after!After#after}
			*
			* @group Test Lifecycle Management
			*/
			teardown(fn) {
				return this.after(fn);
			}
			/**
			* Runs the supplied function after the test is completely finished, and
			* before the next test starts.
			*
			* @group Test Lifecycle Management
			*/
			after(fn) {
				this.#onTeardown.push(fn);
				if (!this.#didOnEOF) {
					this.#didOnEOF = true;
					const onEOF = this.#t.onEOF;
					this.#t.onEOF = () => {
						const ret = onEOF();
						if (isPromise(ret)) return ret.then(() => this.#callTeardown());
						return this.#callTeardown();
					};
				}
			}
			/**
			* call the teardown functions
			*
			* @internal
			*/
			#callTeardown() {
				let fn;
				while (fn = this.#onTeardown.pop()) try {
					const ret = fn.call(this.#t.t);
					if (isPromise(ret)) return ret.then(() => this.#callTeardown());
				} catch (e) {
					this.#onTeardown.length = 0;
					this.#t.threw(e);
					return;
				}
			}
		};
		plugin$15 = (t) => new After(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/function-loop@4.0.0/node_modules/function-loop/dist/mjs/index.js
var loop, loop_;
function init_mjs$2() {
	return (init_mjs$2 = __esmMin((() => {
		loop = (arr, cb, onerr) => loop_(arr, cb, onerr, 0);
		loop_ = (arr, cb, onerr, i) => {
			while (i < arr.length) {
				const fn = arr[i];
				let ret = null;
				try {
					ret = fn();
				} catch (er) {
					return onerr(er);
				}
				i++;
				if (ret && typeof ret.then === "function") return ret.then(() => loop_(arr, cb, onerr, i), onerr);
			}
			return cb();
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+after-each@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/after-each/dist/esm/index.js
var AfterEach, plugin$14;
function init_esm$9() {
	return (init_esm$9 = __esmMin((() => {
		init_mjs$2();
		AfterEach = class AfterEach {
			static #refs = /* @__PURE__ */ new Map();
			#t;
			constructor(t) {
				this.#t = t;
				AfterEach.#refs.set(t, this);
				const pae = t.parent && AfterEach.#refs.get(t.parent);
				if (pae && !t.silent && (pae.#onAfterEach.length || pae.#parentOnAfterEach.length)) this.#parentOnAfterEach = [...pae.#onAfterEach, ...pae.#parentOnAfterEach];
				else this.#parentOnAfterEach = [];
				if (this.#parentOnAfterEach.length) {
					const runMain = t.runMain;
					t.runMain = (cb) => {
						runMain.call(t, () => this.#runAfterEach(cb));
					};
				}
			}
			#onAfterEach = [];
			#parentOnAfterEach = [];
			/**
			* Run the supplied function after every *child* test, and any of those
			* child tests' children, and so on.
			*
			* The test that has just completed is passed in as an argument to the
			* function. Note that at this point, the test is fully ended, so attempting
			* to call assertion methods on it will raise an error.
			*
			* @group Test Lifecycle Management
			*/
			afterEach(fn) {
				this.#onAfterEach.push(fn);
			}
			#runAfterEach(cb) {
				const onerr = (er) => {
					this.#t.threw(er);
					cb();
				};
				loop(this.#parentOnAfterEach.map((f) => () => f(this.#t.t)), cb, onerr);
			}
		};
		plugin$14 = (t) => new AfterEach(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+asserts@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom_d76bc4155ee03d7a79117ba23aba826f/node_modules/@tapjs/asserts/dist/esm/normalize-throws-args.js
var normalizeThrowsArgs;
function init_normalize_throws_args() {
	return (init_normalize_throws_args = __esmMin((() => {
		normalizeThrowsArgs = (defaultMessage, [wanted, message, extra]) => {
			if (typeof wanted === "string") {
				if (typeof message === "object" && message) extra = message;
				message = wanted;
				return [
					void 0,
					message || defaultMessage,
					extra || {}
				];
			}
			if (message && typeof message === "object") return [
				wanted,
				defaultMessage,
				message
			];
			return [
				wanted,
				message || defaultMessage,
				extra || {}
			];
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+asserts@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom_d76bc4155ee03d7a79117ba23aba826f/node_modules/@tapjs/asserts/dist/esm/index.js
var import_events, objects, hasOwn$1, Assertions, isIterable, isRegExp, plugin$13;
function init_esm$10() {
	return (init_esm$10 = __esmMin((() => {
		init_esm$30();
		init_esm$3();
		import_events = /* @__PURE__ */ __toESM(require_events(), 1);
		init_esm$5();
		init_esm$4();
		init_mjs$1();
		init_normalize_throws_args();
		objects = (...a) => !a.some((o) => !o || typeof o !== "object");
		hasOwn$1 = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
		Assertions = class {
			#t;
			#opts;
			#pendingEmits = [];
			#setOnBeforeEnd = false;
			constructor(t, { compareOptions }) {
				this.#t = t;
				if (!compareOptions) {
					for (let p = t.parent; p && !compareOptions; p = p.parent) compareOptions = p.options.compareOptions;
					if (compareOptions) t.options.compareOptions = compareOptions;
				}
				this.#opts = compareOptions || {};
			}
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			#onBeforeEnd() {
				for (const [emitted, emitter, event, handler, msg, extra] of this.#pendingEmits) if (emitted) this.#t.pass(msg, extra);
				else {
					if (emitter instanceof import_events.default) emitter.removeListener(event, handler);
					else emitter.removeEventListener(event, handler);
					this.#t.fail(msg, extra);
				}
			}
			/**
			* Verify that the value is truthy
			*
			* @group Assertion Methods
			*/
			ok(obj, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().ok;
				const me = normalizeMessageExtra("should be equal", [msg, extra]);
				return obj ? this.#t.pass(...me) : this.#t.fail(...me);
			}
			/**
			* Verify that the value is not truthy
			*
			* @group Assertion Methods
			*/
			notOk(obj, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notOk;
				const me = normalizeMessageExtra("should be equal", [msg, extra]);
				return !obj ? this.#t.pass(...me) : this.#t.fail(...me);
			}
			/**
			* Verify that the values are equal
			*
			* @group Assertion Methods
			*/
			equal(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().equal;
				const me = normalizeMessageExtra("should be equal", [msg, extra]);
				if (found === wanted) return this.#t.pass(...me);
				if (objects(found, wanted)) {
					const { match, diff } = strict(found, wanted, this.#opts);
					if (!match) Object.assign(me[1], {
						diff,
						compare: "==="
					});
					else Object.assign(me[1], {
						found,
						wanted,
						note: "object identities differ",
						compare: "==="
					});
				} else Object.assign(me[1], {
					found,
					wanted,
					compare: "==="
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the values are not equal
			*
			* @group Assertion Methods
			*/
			not(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().not;
				const me = normalizeMessageExtra("should not be equal", [msg, extra]);
				if (found !== doNotWant) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant,
					compare: "!=="
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value is of the type specified
			* Type can be either a string, or a constructor.
			*
			* If a string, then it can match either the `typeof` result
			* or 'null' for `null` values, or the `name` property of the
			* object's constructor.
			*
			* @group Assertion Methods
			*/
			type(obj, klass, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().type;
				const name = typeof klass === "function" ? klass.name || "(anonymous constructor)" : klass;
				const args = [msg, extra];
				const me = normalizeMessageExtra(`type is ${name}`, args);
				if (obj === klass) return this.#t.pass(me[0], me[1]);
				const tof = typeof obj;
				const type = !obj && tof === "object" ? "null" : tof === "function" && typeof klass === "function" && klass !== Object ? "object" : tof;
				if (type === "number" && klass === Number || type === "string" && klass === String || type === "bigint" && klass === BigInt || klass === "array" && Array.isArray(obj) || type === "symbol" && klass === Symbol) return this.#t.pass(...me);
				if (type === "object" && klass !== "object") {
					if (typeof klass === "function") {
						me[1].found = Object.getPrototypeOf(obj).constructor.name;
						me[1].wanted = name;
						return this.ok(obj instanceof klass, ...me);
					}
					for (let p = obj; p; p = Object.getPrototypeOf(p)) {
						const ctor = p.constructor && p.constructor.name;
						if (p === klass || ctor === name) return this.#t.pass(...me);
					}
				}
				return this.equal(type, name, ...me);
			}
			/**
			* Verify that the value is loosely equivalent to the supplied pattern
			*
			* @group Assertion Methods
			*/
			same(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().same;
				const me = normalizeMessageExtra("should be equivalent", [msg, extra]);
				const { match, diff } = same$1(found, wanted, this.#opts);
				if (match) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value is not loosely equivalent to the supplied pattern
			*
			* @group Assertion Methods
			*/
			notSame(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notSame;
				const me = normalizeMessageExtra("should not be equivalent", [msg, extra]);
				const { match } = same$1(found, doNotWant, this.#opts);
				if (!match) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value is strictly equivalent to the supplied pattern
			*
			* @group Assertion Methods
			*/
			strictSame(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().strictSame;
				const me = normalizeMessageExtra("should be equivalent strictly", [msg, extra]);
				const { match, diff } = strict(found, wanted, this.#opts);
				if (match) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value is not strictly equivalent to the supplied
			* pattern object
			*
			* @group Assertion Methods
			*/
			strictNotSame(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().strictNotSame;
				const me = normalizeMessageExtra("should not be equivalent strictly", [msg, extra]);
				const { match } = strict(found, doNotWant, this.#opts);
				if (!match) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the object has all of the properties and values in the
			* pattern, matching loosely.
			*
			* @group Assertion Methods
			*/
			has(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().has;
				const me = normalizeMessageExtra("all provided fields should be equivalent", [msg, extra]);
				const { match, diff } = has$1(found, wanted, this.#opts);
				if (match) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the object does NOT have all of the properties and values
			* in the pattern, matching loosely.
			*
			* @group Assertion Methods
			*/
			notHas(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notHas;
				const me = normalizeMessageExtra("all provided fields should not be equivalent", [msg, extra]);
				const { match } = has$1(found, doNotWant, this.#opts);
				if (!match) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value has all of the properties and values in the
			* pattern, matching strictly.
			*
			* @group Assertion Methods
			*/
			hasStrict(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasStrict;
				const me = normalizeMessageExtra("all provided fields should be equivalent strictly", [msg, extra]);
				const { match, diff } = hasStrict$1(found, wanted, this.#opts);
				if (match) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value does NOT contain all of the properties and
			* values in the test pattern, comparing strictly.
			*
			* Note that this will pass if the value has *some* of the listed properties,
			* or if they do not match the same type.
			*
			* @group Assertion Methods
			*/
			notHasStrict(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notHasStrict;
				const me = normalizeMessageExtra("all provided fields should not be equivalent strictly", [msg, extra]);
				const { match } = hasStrict$1(found, doNotWant, this.#opts);
				if (!match) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value matches the pattern provided
			*
			* @group Assertion Methods
			*/
			match(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().match;
				const me = normalizeMessageExtra("should match pattern", [msg, extra]);
				const { match: ok, diff } = match$1(found, wanted, this.#opts);
				if (ok) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value does NOT match the pattern provided.
			*
			* @group Assertion Methods
			*/
			notMatch(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notMatch;
				const me = normalizeMessageExtra("should not match pattern", [msg, extra]);
				const { match: ok } = match$1(found, doNotWant, this.#opts);
				if (!ok) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value matches the pattern provided, with no
			* extra properties.
			*
			* @group Assertion Methods
			*/
			matchOnly(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().matchOnly;
				const me = normalizeMessageExtra("should match pattern", [msg, extra]);
				const { match: ok, diff } = matchOnly$1(found, wanted, this.#opts);
				if (ok) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value does not match the pattern provided, with no
			* extra properties. Ie, it might either not match, or have extra props.
			*
			* @group Assertion Methods
			*/
			notMatchOnly(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notMatchOnly;
				const me = normalizeMessageExtra("should not match pattern", [msg, extra]);
				const { match: ok } = matchOnly$1(found, doNotWant, this.#opts);
				if (!ok) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value matches the pattern provided, with no
			* extra properties.
			*
			* @group Assertion Methods
			*/
			matchOnlyStrict(found, wanted, ...[msg, extra]) {
				const me = normalizeMessageExtra("should match pattern", [msg, extra]);
				const { match: ok, diff } = matchOnlyStrict$1(found, wanted, this.#opts);
				if (ok) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value does not match the pattern provided, with no
			* extra properties. Ie, it might either not match, or have extra props.
			*
			* @group Assertion Methods
			*/
			notMatchOnlyStrict(found, doNotWant, ...[msg, extra]) {
				const me = normalizeMessageExtra("should not match pattern", [msg, extra]);
				const { match: ok } = matchOnlyStrict$1(found, doNotWant, this.#opts);
				if (!ok) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value matches the pattern provided, but fail if any
			* fields *only* match via type coercion.
			*
			* For example,
			*
			* ```ts
			* t.matchStrict({ a: 1 }, { a: Number }, 'this passes')
			* t.matchStrict({ a: 1 }, { a: '1' }, 'this fails')
			* ```
			*
			* @group Assertion Methods
			*/
			matchStrict(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().matchStrict;
				const me = normalizeMessageExtra("should match pattern", [msg, extra]);
				const { match: ok, diff } = matchStrict$1(found, wanted, this.#opts);
				if (ok) return this.#t.pass(...me);
				Object.assign(me[1], { diff });
				return this.#t.fail(...me);
			}
			/**
			* Verify that the value does not match the pattern provided, without
			* type coercion.
			*
			* @group Assertion Methods
			*/
			notMatchStrict(found, doNotWant, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().notMatchStrict;
				const me = normalizeMessageExtra("should not match pattern", [msg, extra]);
				const { match: ok } = matchStrict$1(found, doNotWant, this.#opts);
				if (!ok) return this.#t.pass(...me);
				Object.assign(me[1], {
					found,
					doNotWant
				});
				return this.#t.fail(...me);
			}
			/**
			* Verify that the object has the wanted property, anywhere in its
			* prototype chain.
			*
			* @group Assertion Methods
			*/
			hasProp(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasProp;
				const me = normalizeMessageExtra("specified property should be defined", [msg, extra]);
				Object.assign(me[1], {
					found,
					wanted
				});
				try {
					if (wanted in found && found[wanted] !== void 0) return this.#t.pass(...me);
					else return this.#t.fail(...me);
				} catch (er) {
					return this.#t.fail(er?.message || me[0], me[1]);
				}
			}
			/**
			* Verify that the object has the wanted property, using
			* Object#hasOwnProperty
			*
			* @group Assertion Methods
			*/
			hasOwnProp(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasOwnProp;
				const me = normalizeMessageExtra("specified property should be defined own property", [msg, extra]);
				Object.assign(me[1], {
					found,
					wanted
				});
				try {
					if (hasOwn$1(found, wanted) && found[wanted] !== void 0) return this.#t.pass(...me);
					else return this.#t.fail(...me);
				} catch (er) {
					return this.#t.fail(er?.message || me[0], me[1]);
				}
			}
			/**
			* Verify that the object has all of the properties in the `wanted`
			* list, anywhere in its prototype chain.
			*
			* @group Assertion Methods
			*/
			hasProps(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasProps;
				const me = normalizeMessageExtra("should have all specified properties", [msg, extra]);
				Object.assign(me[1], {
					found,
					wanted
				});
				if (!isIterable(wanted)) return this.#t.fail("property list must be iterable object", me[1]);
				for (const prop of wanted) {
					if (![
						"string",
						"number",
						"symbol"
					].includes(typeof prop)) {
						Object.assign(me[1], { invalidProperty: prop });
						return this.#t.fail("invalid property in hasProps assertion", me[1]);
					}
					try {
						if (!(prop in found && found[prop] !== void 0)) return this.#t.fail(...me);
					} catch (er) {
						return this.#t.fail(er?.message || me[0], me[1]);
					}
				}
				return this.#t.pass(...me);
			}
			/**
			* Verify that the object has all of the properties listed in the
			* `wanted` list, using Object#hasOwnProperties()
			*
			* @group Assertion Methods
			*/
			hasOwnProps(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasOwnProps;
				const me = normalizeMessageExtra("should have all specified properties", [msg, extra]);
				Object.assign(me[1], {
					found,
					wanted
				});
				if (!isIterable(wanted)) return this.#t.fail("property list must be iterable object", me[1]);
				for (const prop of wanted) {
					if (![
						"string",
						"number",
						"symbol"
					].includes(typeof prop)) {
						Object.assign(me[1], { invalidProperty: prop });
						return this.#t.fail("invalid property in hasOwnProps assertion", me[1]);
					}
					try {
						if (!(hasOwn$1(found, prop) && found[prop] !== void 0)) return this.#t.fail(...me);
					} catch (er) {
						return this.#t.fail(er?.message || me[0], me[1]);
					}
				}
				return this.#t.pass(...me);
			}
			/**
			* Verify that the object has all of the properties listed in the
			* `wanted` list, using Object#hasOwnProperties(), and no others
			*
			* @group Assertion Methods
			*/
			hasOwnPropsOnly(found, wanted, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().hasOwnPropsOnly;
				const me = normalizeMessageExtra("should have all specified properties", [msg, extra]);
				Object.assign(me[1], {
					found,
					wanted
				});
				if (!isIterable(wanted)) return this.#t.fail("property list must be iterable object", me[1]);
				const seen = /* @__PURE__ */ new Set();
				for (const prop of wanted) {
					seen.add(prop);
					if (![
						"string",
						"number",
						"symbol"
					].includes(typeof prop)) return this.#t.fail("invalid property in hasOwnPropsOnly assertion", {
						...me[1],
						invalidProperty: prop
					});
					try {
						if (!(hasOwn$1(found, prop) && found[prop] !== void 0)) return this.#t.fail(...me);
					} catch (er) {
						return this.#t.fail(er?.message || me[0], me[1]);
					}
				}
				for (const prop of Object.keys(found)) if (!seen.has(prop)) return this.#t.fail(me[0], {
					...me[1],
					doNotWant: prop
				});
				return this.#t.pass(...me);
			}
			/**
			* Verify that the function throws an error.
			* Thrown error is tested against the `wanted` param if provided, using
			* `t.match()`.
			*
			* Returns false on failure, or the error object thrown on success
			*
			* @group Assertion Methods
			*/
			throws(fn, ...[wanted, msg, extra]) {
				this.#t.currentAssert = this.#bt().throws;
				const args = [
					wanted,
					msg,
					extra
				];
				const [w, m, e] = normalizeThrowsArgs(fn.name || "expected to throw", args);
				try {
					fn();
					return this.#t.fail(m, e);
				} catch (err) {
					const er = err;
					if (er?.name) Object.defineProperty(er, "name", {
						value: er.name + "",
						enumerable: true,
						configurable: true,
						writable: true
					});
					return (w ? this.match(isRegExp(wanted) ? er.message : er, wanted, m, e) : this.#t.pass(m, e)) && er;
				}
			}
			/**
			* Returns the error object if it throws and that does not fail the test
			* (by virtue of being marked skip or todo). Otherwise returns the
			* passing status, like other assertions.
			*
			* @group Assertion Methods
			*/
			doesNotThrow(fn, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().doesNotThrow;
				const args = [msg, extra];
				const me = normalizeMessageExtra(fn.name || "expect to not throw", args);
				try {
					fn();
					return this.#t.pass(...me);
				} catch (er) {
					const res = er !== void 0 && er !== null ? this.error(er, ...me) : this.#t.fail(...me);
					return res && er || res;
				}
			}
			/**
			* resolves to the error object rejected if it rejects as expected,
			* 'false' if it does not, or 'true' if it fails to reject but is marked
			* as skip/todo.
			*
			* @group Assertion Methods
			*/
			async rejects(fnOrPromise, ...[wanted, msg, extra]) {
				const [w, m, e] = normalizeThrowsArgs("expected to reject", [
					wanted,
					msg,
					extra
				]);
				this.#t.currentAssert = this.#bt().rejects;
				e.at = e.at || at$2(this.#t.currentAssert);
				let p;
				try {
					p = typeof fnOrPromise === "function" ? fnOrPromise() : fnOrPromise;
				} catch (er) {
					p = Promise.reject(er);
				}
				if (!isPromise(p)) return this.#t.fail("no promise or async function provided to t.rejects", e);
				const d = new Deferred();
				this.#t.waitOn(d.promise);
				try {
					await p;
					d.resolve(this.#t.fail(m, e));
				} catch (err) {
					const er = err;
					if (er?.name) Object.defineProperty(er, "name", {
						value: er.name + "",
						enumerable: true,
						configurable: true,
						writable: true
					});
					d.resolve((w ? this.match(isRegExp(w) ? er.message : er, w, m, e) : this.#t.pass(m, e)) && (er || true));
				}
				return d.promise;
			}
			/**
			* Resolves to 'true' if the promise resolves successfully, 'false' if
			* it rejects and fails, or the rejection error if it rejects but the
			* failure is accepted by by being marked todo or skip
			*
			* @group Assertion Methods
			*/
			async resolves(fnOrPromise, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().resolves;
				const me = normalizeMessageExtra("expected to resolve", [msg, extra]);
				me[1].at = me[1].at || at$2(this.#t.currentAssert);
				let p;
				try {
					p = typeof fnOrPromise === "function" ? fnOrPromise() : fnOrPromise;
				} catch (er) {
					p = Promise.reject(er);
				}
				if (!isPromise(p)) return this.#t.fail("no promise or async function provided to t.resolves", me[1]);
				const d = new Deferred();
				this.#t.waitOn(d.promise);
				try {
					await p;
					d.resolve(this.#t.pass(...me));
				} catch (er) {
					const res = er !== void 0 && er !== null ? this.error(er, ...me) : this.#t.fail(...me);
					d.resolve(res && er || res);
				}
				return d.promise;
			}
			/**
			* Test the resolved promise result with `t.match()`
			*
			* Resolves to true if it passes, false if the promise rejects or the match
			* fails, or the rejection error value if the promise rejects but the
			* assertion passes by being marked todo/skip.
			*
			* @group Assertion Methods
			*/
			async resolveMatch(fnOrPromise, wanted, ...[msg, extra]) {
				const me = normalizeMessageExtra("expected to resolve and match provided pattern", [msg, extra]);
				this.#t.currentAssert = this.#bt().resolveMatch;
				me[1].at = me[1].at || at$2(this.#t.currentAssert);
				let p;
				try {
					p = typeof fnOrPromise === "function" ? fnOrPromise() : fnOrPromise;
				} catch (er) {
					p = Promise.reject(er);
				}
				if (!isPromise(p)) return this.#t.fail("no promise or async function provided to t.resolveMatch", me[1]);
				const d = new Deferred();
				this.#t.waitOn(d.promise);
				try {
					d.resolve(this.match(await p, wanted, ...me));
				} catch (er) {
					d.resolve(er !== void 0 && er !== null ? this.error(er, ...me) : this.#t.fail(...me));
				}
				return d.promise;
			}
			/**
			* Asserts that the emitter emits the specified event before the test
			* ends. Returns a promise that resolves when the event is emitted.
			* Note that waiting on the returned promise within a test can deadlock
			* the test, if the event never emits, but the returned promise can be
			* a handy way to pause a test until an event happens, if you are
			* reasonably confident that it will fire.
			*
			* @group Assertion Methods
			*/
			emits(emitter, event, ...[msg, extra]) {
				const args = [msg, extra];
				const me = normalizeMessageExtra(`expect ${event} to be emitted`, args);
				me[1].at = me[1].at || at$2(this.#bt().emits);
				me[1].stack = me[1].stack || captureString(this.#bt().emits);
				const d = new Deferred();
				const handler = () => {
					pending[0] = true;
					d.resolve();
				};
				const pending = [
					false,
					emitter,
					event,
					handler,
					...me
				];
				this.#pendingEmits.push(pending);
				if (emitter instanceof import_events.default) emitter.once(event, handler);
				else emitter.addEventListener(event, handler, { once: true });
				if (!this.#setOnBeforeEnd) {
					this.#setOnBeforeEnd = true;
					const obe = this.#t.onbeforeend;
					this.#t.onbeforeend = () => {
						this.#onBeforeEnd();
						return obe.call(this.#t);
					};
				}
				return d.promise;
			}
			/**
			* Assert that an error object is not provided.
			*
			* Like with {@link @tapjs/asserts!index.Assertions#doesNotThrow}, you
			* can also usually just throw the error, and tap will handle that
			* reasonably.
			*
			* This is useful in cases where you just want to assert that a callback did
			* not receive an error, without necessarily aborting the callback function
			* entirely. Both the origin of the error and the location of the failed
			* assertion will be printed in the test results.
			*
			* It is also used internally in
			* {@link @tapjs/asserts!index.Assertions#resolves},
			* {@link @tapjs/asserts!index.Assertions#doesNotThrow},
			* and {@link @tapjs/asserts!index.Assertions#resolveMatch} to show both
			* the source of a raised error as well as the callsite where the assertion
			* failed.
			*
			* @group Assertion Methods
			*/
			error(er, ...[msg, extra]) {
				const me = normalizeMessageExtra(`should not error`, [msg, extra]);
				this.#t.currentAssert = this.#bt().error;
				if (er === void 0 || er === null) return this.#t.pass(...me);
				if (!(er instanceof Error)) return this.#t.fail(...normalizeMessageExtra("non-Error error encountered", [msg, {
					...me[1],
					found: er
				}]));
				me[1].message = er?.message || me[0];
				const { at, stack } = me[1];
				const ex = extraFromError(er, me[1]);
				const { cause } = ex;
				ex.cause = {
					message: er.message || msg,
					at: ex.at,
					stack: ex.stack
				};
				if (cause !== void 0) ex.cause.cause = cause;
				ex.at = at;
				ex.stack = stack;
				return this.#t.fail(ex.message, ex);
			}
		};
		isIterable = (it) => typeof it === "string" || it instanceof String || !!it && typeof it === "object" && typeof it[Symbol.iterator] === "function";
		isRegExp = (re) => Object.prototype.toString.call(re) === "[object RegExp]";
		plugin$13 = (t, opts = {}) => new Assertions(t, opts);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+before@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/before/dist/esm/index.js
var Before, plugin$12;
function init_esm$11() {
	return (init_esm$11 = __esmMin((() => {
		init_esm$5();
		Before = class {
			#t;
			constructor(t) {
				this.#t = t;
			}
			/**
			* Just run the supplied function right away, but do not run any
			* child tests until it has completed.
			*
			* This is handy when some setup may require asynchronous actions, and
			* tests should wait until after it completes.
			*
			* @group Test Lifecycle Management
			*/
			before(fn) {
				this.#t.currentAssert = this.before;
				if (this.#t.occupied) {
					if (this.#t.jobs > 1) this.#t.t.test("pause for before()", {
						silent: true,
						buffered: false
					}, (t) => t.end());
					this.#t.queue.push(() => this.#call(fn, true));
				} else this.#call(fn);
			}
			#call(fn, deferred = false) {
				this.#t.currentAssert = this.before;
				const ret = fn.call(this.#t.t);
				if (isPromise(ret) && !deferred) this.#t.waitOn(ret, (w) => {
					if (w.rejected) {
						this.#t.queue.length = 0;
						this.#t.threw(w.value);
						this.#t.end();
					}
				});
				return ret;
			}
		};
		plugin$12 = (t) => new Before(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+before-each@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/before-each/dist/esm/index.js
var BeforeEach, plugin$11;
function init_esm$12() {
	return (init_esm$12 = __esmMin((() => {
		init_mjs$2();
		BeforeEach = class BeforeEach {
			static #refs = /* @__PURE__ */ new Map();
			#t;
			constructor(t) {
				this.#t = t;
				BeforeEach.#refs.set(t, this);
				const pbe = t.parent && BeforeEach.#refs.get(t.parent);
				if (pbe && !t.silent) this.#onBeforeEach = [...pbe.#onBeforeEach];
				else this.#onBeforeEach = [];
				if (this.#onBeforeEach.length) {
					const runMain = t.runMain;
					t.runMain = (cb) => {
						this.#runBeforeEach(() => runMain.call(t, cb));
					};
				}
			}
			#onBeforeEach;
			/**
			* Run the supplied function before any child tests, and all of their
			* children, and so on.
			*
			* The test about to run is an argument to the function. While its test
			* method has not yet run, it is safe to call test methods on it, but note
			* that this may potentially be confusing if for example you call `t.plan()`
			* and this conflicts with the `t.plan()` called in the test method.
			*
			* @group Test Lifecycle Management
			*/
			beforeEach(fn) {
				this.#onBeforeEach.push(fn);
			}
			#runBeforeEach(cb) {
				const onerr = (er) => {
					this.#t.threw(er);
					cb();
				};
				loop(this.#onBeforeEach.map((f) => () => f(this.#t.t)), cb, onerr);
			}
		};
		plugin$11 = (t) => new BeforeEach(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+chdir@3.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/chdir/dist/esm/index.js
var Chdir, plugin$10;
function init_esm$13() {
	return (init_esm$13 = __esmMin((() => {
		init_esm$30();
		Chdir = class {
			#t;
			#didOnEOF = false;
			constructor(t) {
				this.#t = t;
			}
			/**
			* Change the working directory, for the context of a single test.
			*/
			chdir(dir) {
				if (!this.#didOnEOF) {
					/* c8 ignore next - very rarely relevant */
					const back = proc$1?.cwd?.() || cwd;
					this.#didOnEOF = true;
					const { onEOF } = this.#t;
					this.#t.onEOF = async () => {
						this.#t.onEOF = onEOF;
						proc$1?.chdir?.(back);
						await onEOF();
					};
				}
				proc$1?.chdir?.(dir);
			}
		};
		plugin$10 = (t) => new Chdir(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+filter@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/filter/dist/esm/index.js
var reRegExpLiteral, Filter, plugin$9;
function init_esm$14() {
	return (init_esm$14 = __esmMin((() => {
		init_esm$30();
		reRegExpLiteral = /^\/(.*)\/([a-z]*)$/;
		Filter = class {
			#t;
			#grep = [];
			#grepInvert;
			#runOnly;
			#filterQuietly;
			get runOnly() {
				return this.#runOnly;
			}
			set runOnly(o) {
				this.#runOnly = o;
			}
			constructor(t, opts) {
				this.#t = t;
				const eq = env?.TAP_FILTER_QUIETLY;
				this.#filterQuietly = eq === "1" || !!t.options.failSkip && eq !== "0";
				const { grep, grepInvert, runOnly } = opts.context === Symbol.for("tap.isRunner") ? {
					grep: [],
					grepInvert: false,
					runOnly: false
				} : opts;
				if (grep !== void 0) this.#grep = !Array.isArray(grep) ? [grep] : grep;
				else if (env.TAP_GREP !== void 0) this.#grep = env.TAP_GREP.split("\n").map((g) => {
					const p = g.match(reRegExpLiteral);
					g = p && p[1] ? p[1] : g;
					const flags = p ? p[2] : "";
					return new RegExp(g, flags);
				});
				if (grepInvert !== void 0) this.#grepInvert = !!grepInvert;
				else this.#grepInvert = env.TAP_INVERT === "1";
				if (runOnly !== void 0) this.#runOnly = !!runOnly;
				else this.#runOnly = env.TAP_ONLY === "1";
				if (this.#grep?.length) t.options.grep = this.#grep;
				const { shouldSkipChild } = t;
				t.shouldSkipChild = (extra) => this.#shouldSkipChild(extra, shouldSkipChild);
			}
			#shouldSkipChild(extra, shouldSkipChild) {
				const opts = extra;
				const [pattern, ...rest] = this.#grep;
				if (pattern !== void 0) {
					/* c8 ignore start */
					const name = opts.name || "";
					/* c8 ignore stop */
					const m = typeof pattern === "string" ? name.includes(pattern) : pattern.test(name);
					if (!(this.#grepInvert ? !m : m)) {
						if (!this.#filterQuietly) opts.skip = `filter${this.#grepInvert ? " out" : ""}: ${pattern}`;
						shouldSkipChild(opts);
						return true;
					} else opts.grep = rest;
				} else if (this.#grep) opts.grep = [];
				if (this.#runOnly && !opts.only) {
					if (!this.#filterQuietly) opts.skip = "filter: only";
					shouldSkipChild(opts);
					return true;
				}
				if (opts.only && !this.#runOnly) this.#t.comment("%j has `only` set but all tests run", extra.name);
				if (typeof opts.runOnly === "undefined") opts.runOnly = this.#runOnly;
				return shouldSkipChild(opts);
			}
			only(...args) {
				const extra = parseTestArgs(...args);
				/* c8 ignore start */
				const name = extra.name || "";
				/* c8 ignore stop */
				return this.#t.t.test(name, {
					...extra,
					only: true
				}, extra.cb);
			}
		};
		plugin$9 = (t, opts) => new Filter(t, opts);
	})))();
}
// ../../common/temp/node_modules/.pnpm/glob@13.0.6/node_modules/glob/dist/esm/index.min.js
function Ht(n) {
	return isNaN(n) ? n.charCodeAt(0) : parseInt(n, 10);
}
function ps(n) {
	return n.replace(as, fe).replace(ls, ue).replace(cs, qt).replace(fs, de).replace(us, pe);
}
function ms(n) {
	return n.replace(is, "\\").replace(rs, "{").replace(ns, "}").replace(os, ",").replace(hs, ".");
}
function me(n) {
	if (!n) return [""];
	let t = [], e = Gt("{", "}", n);
	if (!e) return n.split(",");
	let { pre: s, body: i, post: r } = e, o = s.split(",");
	o[o.length - 1] += "{" + i + "}";
	let h = me(r);
	return r.length && (o[o.length - 1] += h.shift(), o.push.apply(o, h)), t.push.apply(t, o), t;
}
function ge(n, t = {}) {
	if (!n) return [];
	let { max: e = ds } = t;
	return n.slice(0, 2) === "{}" && (n = "\\{\\}" + n.slice(2)), ht$1(ps(n), e, !0).map(ms);
}
function gs(n) {
	return "{" + n + "}";
}
function ws(n) {
	return /^-?0\d/.test(n);
}
function ys(n, t) {
	return n <= t;
}
function bs(n, t) {
	return n >= t;
}
function ht$1(n, t, e) {
	let s = [], i = Gt("{", "}", n);
	if (!i) return [n];
	let r = i.pre, o = i.post.length ? ht$1(i.post, t, !1) : [""];
	if (/\$$/.test(i.pre)) for (let h = 0; h < o.length && h < t; h++) {
		let a = r + "{" + i.body + "}" + o[h];
		s.push(a);
	}
	else {
		let h = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(i.body), a = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(i.body), l = h || a, u = i.body.indexOf(",") >= 0;
		if (!l && !u) return i.post.match(/,(?!,).*\}/) ? (n = i.pre + "{" + i.body + qt + i.post, ht$1(n, t, !0)) : [n];
		let c;
		if (l) c = i.body.split(/\.\./);
		else if (c = me(i.body), c.length === 1 && c[0] !== void 0 && (c = ht$1(c[0], t, !1).map(gs), c.length === 1)) return o.map((f) => i.pre + c[0] + f);
		let d;
		if (l && c[0] !== void 0 && c[1] !== void 0) {
			let f = Ht(c[0]), m = Ht(c[1]), p = Math.max(c[0].length, c[1].length), w = c.length === 3 && c[2] !== void 0 ? Math.abs(Ht(c[2])) : 1, g = ys;
			m < f && (w *= -1, g = bs);
			let E = c.some(ws);
			d = [];
			for (let y = f; g(y, m); y += w) {
				let b;
				if (a) b = String.fromCharCode(y), b === "\\" && (b = "");
				else if (b = String(y), E) {
					let z = p - b.length;
					if (z > 0) {
						let $ = new Array(z + 1).join("0");
						y < 0 ? b = "-" + $ + b.slice(1) : b = $ + b;
					}
				}
				d.push(b);
			}
		} else {
			d = [];
			for (let f = 0; f < c.length; f++) d.push.apply(d, ht$1(c[f], t, !1));
		}
		for (let f = 0; f < d.length; f++) for (let m = 0; m < o.length && s.length < t; m++) {
			let p = r + d[f] + o[m];
			(!e || l || p) && s.push(p);
		}
	}
	return s;
}
function Bt(n, t = {}) {
	return new I$2(n, t).streamSync();
}
function Qe(n, t = {}) {
	return new I$2(n, t).stream();
}
function ts(n, t = {}) {
	return new I$2(n, t).walkSync();
}
async function Je(n, t = {}) {
	return new I$2(n, t).walk();
}
function Ut$1(n, t = {}) {
	return new I$2(n, t).iterateSync();
}
function es(n, t = {}) {
	return new I$2(n, t).iterate();
}
var import___vite_browser_external$62, import___vite_browser_external$63, import___vite_browser_external$64, import___vite_browser_external$65, import___vite_browser_external$66, import___vite_browser_external$67, import___vite_browser_external$68, import___vite_browser_external$69, Gt, ce, ss, fe, ue, qt, de, pe, is, rs, ns, os, hs, as, ls, cs, fs, us, ds, at$1, Ss, lt$1, Es, we, ye, W$2, xs, be, vs, Ct, Cs, Ts, As, ks, Kt, Se, Ee, Q$1, tt$1, O$2, Rs, Os, Fs, Ds, Ms, Ns, _s, Ls, Ws, Ps, js, Is, zs, Bs, Us, $s, Gs, Hs, Ce, Te, Ae, xe, A$2, Vs, Ys, Xs, Js, N$2, Zs, ke, Qs, ti, ve, ei, D$1, si, Oe, Vt, Fe, At$1, Re, ii, q$1, De, Tt$1, ri, ft$1, Ne, oi, hi, ai, G$2, H$2, K$2, kt$1, ut$1, Rt$1, _e, Ot$1, Le, P$2, et$1, v$2, dt$1, st$1, C$1, F$1, T$2, Yt, Ft$1, k$2, x$1, Xt, Jt, We, Zt, B$1, Qt, Dt$1, pt$1, Y$2, M$2, mt$1, li, ci, fi, ui, Mt$1, te, di, pi, V$2, vi, wt$1, Ue, $e, Ri, Oi, L$2, Ge, He, U$1, qe, Ke, X$1, Ve, _$2, gt$1, se, je, yt$1, j$2, Nt$1, Lt$1, Ie, Fi, ie, ze, bt$1, Be, _t$1, Wt$1, ne, Ye, R$2, Pt$1, jt$1, It$1, it$1, rt$1, St$1, Xe, Di, Mi, Ni, nt$1, _i, ot$1, oe, he, ae, Et$1, Li, zt, xt$1, vt$1, Pi, I$2, le, ji, Ii, zi, Bi, Ui, Ze;
function init_index_min() {
	return (init_index_min = __esmMin((() => {
		import___vite_browser_external$62 = require___vite_browser_external();
		import___vite_browser_external$63 = require___vite_browser_external();
		import___vite_browser_external$64 = require___vite_browser_external();
		import___vite_browser_external$65 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$66 = require___vite_browser_external();
		import___vite_browser_external$67 = require___vite_browser_external();
		import___vite_browser_external$68 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$69 = require___vite_browser_external();
		Gt = (n, t, e) => {
			let s = n instanceof RegExp ? ce(n, e) : n, i = t instanceof RegExp ? ce(t, e) : t, r = s !== null && i != null && ss(s, i, e);
			return r && {
				start: r[0],
				end: r[1],
				pre: e.slice(0, r[0]),
				body: e.slice(r[0] + s.length, r[1]),
				post: e.slice(r[1] + i.length)
			};
		};
		ce = (n, t) => {
			let e = t.match(n);
			return e ? e[0] : null;
		};
		ss = (n, t, e) => {
			let s, i, r, o, h, a = e.indexOf(n), l = e.indexOf(t, a + 1), u = a;
			if (a >= 0 && l > 0) {
				if (n === t) return [a, l];
				for (s = [], r = e.length; u >= 0 && !h;) {
					if (u === a) s.push(u), a = e.indexOf(n, u + 1);
					else if (s.length === 1) {
						let c = s.pop();
						c !== void 0 && (h = [c, l]);
					} else i = s.pop(), i !== void 0 && i < r && (r = i, o = l), l = e.indexOf(t, u + 1);
					u = a < l && a >= 0 ? a : l;
				}
				s.length && o !== void 0 && (h = [r, o]);
			}
			return h;
		};
		fe = "\0SLASH" + Math.random() + "\0";
		ue = "\0OPEN" + Math.random() + "\0";
		qt = "\0CLOSE" + Math.random() + "\0";
		de = "\0COMMA" + Math.random() + "\0";
		pe = "\0PERIOD" + Math.random() + "\0";
		is = new RegExp(fe, "g");
		rs = new RegExp(ue, "g");
		ns = new RegExp(qt, "g");
		os = new RegExp(de, "g");
		hs = new RegExp(pe, "g");
		as = /\\\\/g;
		ls = /\\{/g;
		cs = /\\}/g;
		fs = /\\,/g;
		us = /\\./g;
		ds = 1e5;
		at$1 = (n) => {
			if (typeof n != "string") throw new TypeError("invalid pattern");
			if (n.length > 65536) throw new TypeError("pattern is too long");
		};
		Ss = {
			"[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", !0],
			"[:alpha:]": ["\\p{L}\\p{Nl}", !0],
			"[:ascii:]": ["\\x00-\\x7f", !1],
			"[:blank:]": ["\\p{Zs}\\t", !0],
			"[:cntrl:]": ["\\p{Cc}", !0],
			"[:digit:]": ["\\p{Nd}", !0],
			"[:graph:]": [
				"\\p{Z}\\p{C}",
				!0,
				!0
			],
			"[:lower:]": ["\\p{Ll}", !0],
			"[:print:]": ["\\p{C}", !0],
			"[:punct:]": ["\\p{P}", !0],
			"[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", !0],
			"[:upper:]": ["\\p{Lu}", !0],
			"[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", !0],
			"[:xdigit:]": ["A-Fa-f0-9", !1]
		};
		lt$1 = (n) => n.replace(/[[\]\\-]/g, "\\$&");
		Es = (n) => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
		we = (n) => n.join("");
		ye = (n, t) => {
			let e = t;
			if (n.charAt(e) !== "[") throw new Error("not in a brace expression");
			let s = [], i = [], r = e + 1, o = !1, h = !1, a = !1, l = !1, u = e, c = "";
			t: for (; r < n.length;) {
				let p = n.charAt(r);
				if ((p === "!" || p === "^") && r === e + 1) {
					l = !0, r++;
					continue;
				}
				if (p === "]" && o && !a) {
					u = r + 1;
					break;
				}
				if (o = !0, p === "\\" && !a) {
					a = !0, r++;
					continue;
				}
				if (p === "[" && !a) {
					for (let [w, [g, S, E]] of Object.entries(Ss)) if (n.startsWith(w, r)) {
						if (c) return [
							"$.",
							!1,
							n.length - e,
							!0
						];
						r += w.length, E ? i.push(g) : s.push(g), h = h || S;
						continue t;
					}
				}
				if (a = !1, c) {
					p > c ? s.push(lt$1(c) + "-" + lt$1(p)) : p === c && s.push(lt$1(p)), c = "", r++;
					continue;
				}
				if (n.startsWith("-]", r + 1)) {
					s.push(lt$1(p + "-")), r += 2;
					continue;
				}
				if (n.startsWith("-", r + 1)) {
					c = p, r += 2;
					continue;
				}
				s.push(lt$1(p)), r++;
			}
			if (u < r) return [
				"",
				!1,
				0,
				!1
			];
			if (!s.length && !i.length) return [
				"$.",
				!1,
				n.length - e,
				!0
			];
			if (i.length === 0 && s.length === 1 && /^\\?.$/.test(s[0]) && !l) return [
				Es(s[0].length === 2 ? s[0].slice(-1) : s[0]),
				!1,
				u - e,
				!1
			];
			let d = "[" + (l ? "^" : "") + we(s) + "]", f = "[" + (l ? "" : "^") + we(i) + "]";
			return [
				s.length && i.length ? "(" + d + "|" + f + ")" : s.length ? d : f,
				h,
				u - e,
				!0
			];
		};
		W$2 = (n, { windowsPathsNoEscape: t = !1, magicalBraces: e = !0 } = {}) => e ? t ? n.replace(/\[([^\/\\])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^\/\\])\]/g, "$1$2").replace(/\\([^\/])/g, "$1") : t ? n.replace(/\[([^\/\\{}])\]/g, "$1") : n.replace(/((?!\\).|^)\[([^\/\\{}])\]/g, "$1$2").replace(/\\([^\/{}])/g, "$1");
		xs = /* @__PURE__ */ new Set([
			"!",
			"?",
			"+",
			"*",
			"@"
		]);
		be = (n) => xs.has(n);
		vs = "(?!(?:^|/)\\.\\.?(?:$|/))";
		Ct = "(?!\\.)";
		Cs = /* @__PURE__ */ new Set(["[", "."]);
		Ts = /* @__PURE__ */ new Set(["..", "."]);
		As = /* @__PURE__ */ new Set("().*{}+?[]^$\\!");
		ks = (n) => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
		Kt = "[^/]";
		Se = Kt + "*?";
		Ee = Kt + "+?";
		Q$1 = class n {
			type;
			#t;
			#s;
			#n = !1;
			#r = [];
			#o;
			#S;
			#w;
			#c = !1;
			#h;
			#u;
			#f = !1;
			constructor(t, e, s = {}) {
				this.type = t, t && (this.#s = !0), this.#o = e, this.#t = this.#o ? this.#o.#t : this, this.#h = this.#t === this ? s : this.#t.#h, this.#w = this.#t === this ? [] : this.#t.#w, t === "!" && !this.#t.#c && this.#w.push(this), this.#S = this.#o ? this.#o.#r.length : 0;
			}
			get hasMagic() {
				if (this.#s !== void 0) return this.#s;
				for (let t of this.#r) if (typeof t != "string" && (t.type || t.hasMagic)) return this.#s = !0;
				return this.#s;
			}
			toString() {
				return this.#u !== void 0 ? this.#u : this.type ? this.#u = this.type + "(" + this.#r.map((t) => String(t)).join("|") + ")" : this.#u = this.#r.map((t) => String(t)).join("");
			}
			#a() {
				if (this !== this.#t) throw new Error("should only call on root");
				if (this.#c) return this;
				this.toString(), this.#c = !0;
				let t;
				for (; t = this.#w.pop();) {
					if (t.type !== "!") continue;
					let e = t, s = e.#o;
					for (; s;) {
						for (let i = e.#S + 1; !s.type && i < s.#r.length; i++) for (let r of t.#r) {
							if (typeof r == "string") throw new Error("string part in extglob AST??");
							r.copyIn(s.#r[i]);
						}
						e = s, s = e.#o;
					}
				}
				return this;
			}
			push(...t) {
				for (let e of t) if (e !== "") {
					if (typeof e != "string" && !(e instanceof n && e.#o === this)) throw new Error("invalid part: " + e);
					this.#r.push(e);
				}
			}
			toJSON() {
				let t = this.type === null ? this.#r.slice().map((e) => typeof e == "string" ? e : e.toJSON()) : [this.type, ...this.#r.map((e) => e.toJSON())];
				return this.isStart() && !this.type && t.unshift([]), this.isEnd() && (this === this.#t || this.#t.#c && this.#o?.type === "!") && t.push({}), t;
			}
			isStart() {
				if (this.#t === this) return !0;
				if (!this.#o?.isStart()) return !1;
				if (this.#S === 0) return !0;
				let t = this.#o;
				for (let e = 0; e < this.#S; e++) {
					let s = t.#r[e];
					if (!(s instanceof n && s.type === "!")) return !1;
				}
				return !0;
			}
			isEnd() {
				if (this.#t === this || this.#o?.type === "!") return !0;
				if (!this.#o?.isEnd()) return !1;
				if (!this.type) return this.#o?.isEnd();
				let t = this.#o ? this.#o.#r.length : 0;
				return this.#S === t - 1;
			}
			copyIn(t) {
				typeof t == "string" ? this.push(t) : this.push(t.clone(this));
			}
			clone(t) {
				let e = new n(this.type, t);
				for (let s of this.#r) e.copyIn(s);
				return e;
			}
			static #i(t, e, s, i) {
				let r = !1, o = !1, h = -1, a = !1;
				if (e.type === null) {
					let f = s, m = "";
					for (; f < t.length;) {
						let p = t.charAt(f++);
						if (r || p === "\\") {
							r = !r, m += p;
							continue;
						}
						if (o) {
							f === h + 1 ? (p === "^" || p === "!") && (a = !0) : p === "]" && !(f === h + 2 && a) && (o = !1), m += p;
							continue;
						} else if (p === "[") {
							o = !0, h = f, a = !1, m += p;
							continue;
						}
						if (!i.noext && be(p) && t.charAt(f) === "(") {
							e.push(m), m = "";
							let w = new n(p, e);
							f = n.#i(t, w, f, i), e.push(w);
							continue;
						}
						m += p;
					}
					return e.push(m), f;
				}
				let l = s + 1, u = new n(null, e), c = [], d = "";
				for (; l < t.length;) {
					let f = t.charAt(l++);
					if (r || f === "\\") {
						r = !r, d += f;
						continue;
					}
					if (o) {
						l === h + 1 ? (f === "^" || f === "!") && (a = !0) : f === "]" && !(l === h + 2 && a) && (o = !1), d += f;
						continue;
					} else if (f === "[") {
						o = !0, h = l, a = !1, d += f;
						continue;
					}
					if (be(f) && t.charAt(l) === "(") {
						u.push(d), d = "";
						let m = new n(f, u);
						u.push(m), l = n.#i(t, m, l, i);
						continue;
					}
					if (f === "|") {
						u.push(d), d = "", c.push(u), u = new n(null, e);
						continue;
					}
					if (f === ")") return d === "" && e.#r.length === 0 && (e.#f = !0), u.push(d), d = "", e.push(...c, u), l;
					d += f;
				}
				return e.type = null, e.#s = void 0, e.#r = [t.substring(s - 1)], l;
			}
			static fromGlob(t, e = {}) {
				let s = new n(null, void 0, e);
				return n.#i(t, s, 0, e), s;
			}
			toMMPattern() {
				if (this !== this.#t) return this.#t.toMMPattern();
				let t = this.toString(), [e, s, i, r] = this.toRegExpSource();
				if (!(i || this.#s || this.#h.nocase && !this.#h.nocaseMagicOnly && t.toUpperCase() !== t.toLowerCase())) return s;
				let h = (this.#h.nocase ? "i" : "") + (r ? "u" : "");
				return Object.assign(new RegExp(`^${e}$`, h), {
					_src: e,
					_glob: t
				});
			}
			get options() {
				return this.#h;
			}
			toRegExpSource(t) {
				let e = t ?? !!this.#h.dot;
				if (this.#t === this && this.#a(), !this.type) {
					let a = this.isStart() && this.isEnd() && !this.#r.some((f) => typeof f != "string"), l = this.#r.map((f) => {
						let [m, p, w, g] = typeof f == "string" ? n.#E(f, this.#s, a) : f.toRegExpSource(t);
						return this.#s = this.#s || w, this.#n = this.#n || g, m;
					}).join(""), u = "";
					if (this.isStart() && typeof this.#r[0] == "string" && !(this.#r.length === 1 && Ts.has(this.#r[0]))) {
						let m = Cs, p = e && m.has(l.charAt(0)) || l.startsWith("\\.") && m.has(l.charAt(2)) || l.startsWith("\\.\\.") && m.has(l.charAt(4)), w = !e && !t && m.has(l.charAt(0));
						u = p ? vs : w ? Ct : "";
					}
					let c = "";
					return this.isEnd() && this.#t.#c && this.#o?.type === "!" && (c = "(?:$|\\/)"), [
						u + l + c,
						W$2(l),
						this.#s = !!this.#s,
						this.#n
					];
				}
				let s = this.type === "*" || this.type === "+", i = this.type === "!" ? "(?:(?!(?:" : "(?:", r = this.#d(e);
				if (this.isStart() && this.isEnd() && !r && this.type !== "!") {
					let a = this.toString();
					return this.#r = [a], this.type = null, this.#s = void 0, [
						a,
						W$2(this.toString()),
						!1,
						!1
					];
				}
				let o = !s || t || e || !Ct ? "" : this.#d(!0);
				o === r && (o = ""), o && (r = `(?:${r})(?:${o})*?`);
				let h = "";
				if (this.type === "!" && this.#f) h = (this.isStart() && !e ? Ct : "") + Ee;
				else {
					let a = this.type === "!" ? "))" + (this.isStart() && !e && !t ? Ct : "") + Se + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && o ? ")" : this.type === "*" && o ? ")?" : `)${this.type}`;
					h = i + r + a;
				}
				return [
					h,
					W$2(r),
					this.#s = !!this.#s,
					this.#n
				];
			}
			#d(t) {
				return this.#r.map((e) => {
					if (typeof e == "string") throw new Error("string type in extglob ast??");
					let [s, i, r, o] = e.toRegExpSource(t);
					return this.#n = this.#n || o, s;
				}).filter((e) => !(this.isStart() && this.isEnd()) || !!e).join("|");
			}
			static #E(t, e, s = !1) {
				let i = !1, r = "", o = !1, h = !1;
				for (let a = 0; a < t.length; a++) {
					let l = t.charAt(a);
					if (i) {
						i = !1, r += (As.has(l) ? "\\" : "") + l;
						continue;
					}
					if (l === "*") {
						if (h) continue;
						h = !0, r += s && /^[*]+$/.test(t) ? Ee : Se, e = !0;
						continue;
					} else h = !1;
					if (l === "\\") {
						a === t.length - 1 ? r += "\\\\" : i = !0;
						continue;
					}
					if (l === "[") {
						let [u, c, d, f] = ye(t, a);
						if (d) {
							r += u, o = o || c, a += d - 1, e = e || f;
							continue;
						}
					}
					if (l === "?") {
						r += Kt, e = !0;
						continue;
					}
					r += ks(l);
				}
				return [
					r,
					W$2(t),
					!!e,
					o
				];
			}
		};
		tt$1 = (n, { windowsPathsNoEscape: t = !1, magicalBraces: e = !1 } = {}) => e ? t ? n.replace(/[?*()[\]{}]/g, "[$&]") : n.replace(/[?*()[\]\\{}]/g, "\\$&") : t ? n.replace(/[?*()[\]]/g, "[$&]") : n.replace(/[?*()[\]\\]/g, "\\$&");
		O$2 = (n, t, e = {}) => (at$1(t), !e.nocomment && t.charAt(0) === "#" ? !1 : new D$1(t, e).match(n));
		Rs = /^\*+([^+@!?\*\[\(]*)$/;
		Os = (n) => (t) => !t.startsWith(".") && t.endsWith(n);
		Fs = (n) => (t) => t.endsWith(n);
		Ds = (n) => (n = n.toLowerCase(), (t) => !t.startsWith(".") && t.toLowerCase().endsWith(n));
		Ms = (n) => (n = n.toLowerCase(), (t) => t.toLowerCase().endsWith(n));
		Ns = /^\*+\.\*+$/;
		_s = (n) => !n.startsWith(".") && n.includes(".");
		Ls = (n) => n !== "." && n !== ".." && n.includes(".");
		Ws = /^\.\*+$/;
		Ps = (n) => n !== "." && n !== ".." && n.startsWith(".");
		js = /^\*+$/;
		Is = (n) => n.length !== 0 && !n.startsWith(".");
		zs = (n) => n.length !== 0 && n !== "." && n !== "..";
		Bs = /^\?+([^+@!?\*\[\(]*)?$/;
		Us = ([n, t = ""]) => {
			let e = Ce([n]);
			return t ? (t = t.toLowerCase(), (s) => e(s) && s.toLowerCase().endsWith(t)) : e;
		};
		$s = ([n, t = ""]) => {
			let e = Te([n]);
			return t ? (t = t.toLowerCase(), (s) => e(s) && s.toLowerCase().endsWith(t)) : e;
		};
		Gs = ([n, t = ""]) => {
			let e = Te([n]);
			return t ? (s) => e(s) && s.endsWith(t) : e;
		};
		Hs = ([n, t = ""]) => {
			let e = Ce([n]);
			return t ? (s) => e(s) && s.endsWith(t) : e;
		};
		Ce = ([n]) => {
			let t = n.length;
			return (e) => e.length === t && !e.startsWith(".");
		};
		Te = ([n]) => {
			let t = n.length;
			return (e) => e.length === t && e !== "." && e !== "..";
		};
		Ae = typeof process == "object" && process ? {}.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix";
		xe = {
			win32: { sep: "\\" },
			posix: { sep: "/" }
		};
		O$2.sep = Ae === "win32" ? xe.win32.sep : xe.posix.sep;
		A$2 = Symbol("globstar **");
		O$2.GLOBSTAR = A$2;
		Vs = "[^/]*?";
		Ys = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?";
		Xs = "(?:(?!(?:\\/|^)\\.).)*?";
		Js = (n, t = {}) => (e) => O$2(e, n, t);
		O$2.filter = Js;
		N$2 = (n, t = {}) => Object.assign({}, n, t);
		Zs = (n) => {
			if (!n || typeof n != "object" || !Object.keys(n).length) return O$2;
			let t = O$2;
			return Object.assign((s, i, r = {}) => t(s, i, N$2(n, r)), {
				Minimatch: class extends t.Minimatch {
					constructor(i, r = {}) {
						super(i, N$2(n, r));
					}
					static defaults(i) {
						return t.defaults(N$2(n, i)).Minimatch;
					}
				},
				AST: class extends t.AST {
					constructor(i, r, o = {}) {
						super(i, r, N$2(n, o));
					}
					static fromGlob(i, r = {}) {
						return t.AST.fromGlob(i, N$2(n, r));
					}
				},
				unescape: (s, i = {}) => t.unescape(s, N$2(n, i)),
				escape: (s, i = {}) => t.escape(s, N$2(n, i)),
				filter: (s, i = {}) => t.filter(s, N$2(n, i)),
				defaults: (s) => t.defaults(N$2(n, s)),
				makeRe: (s, i = {}) => t.makeRe(s, N$2(n, i)),
				braceExpand: (s, i = {}) => t.braceExpand(s, N$2(n, i)),
				match: (s, i, r = {}) => t.match(s, i, N$2(n, r)),
				sep: t.sep,
				GLOBSTAR: A$2
			});
		};
		O$2.defaults = Zs;
		ke = (n, t = {}) => (at$1(n), t.nobrace || !/\{(?:(?!\{).)*\}/.test(n) ? [n] : ge(n, { max: t.braceExpandMax }));
		O$2.braceExpand = ke;
		Qs = (n, t = {}) => new D$1(n, t).makeRe();
		O$2.makeRe = Qs;
		ti = (n, t, e = {}) => {
			let s = new D$1(t, e);
			return n = n.filter((i) => s.match(i)), s.options.nonull && !n.length && n.push(t), n;
		};
		O$2.match = ti;
		ve = /[?*]|[+@!]\(.*?\)|\[|\]/;
		ei = (n) => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
		D$1 = class {
			options;
			set;
			pattern;
			windowsPathsNoEscape;
			nonegate;
			negate;
			comment;
			empty;
			preserveMultipleSlashes;
			partial;
			globSet;
			globParts;
			nocase;
			isWindows;
			platform;
			windowsNoMagicRoot;
			regexp;
			constructor(t, e = {}) {
				at$1(t), e = e || {}, this.options = e, this.pattern = t, this.platform = e.platform || Ae, this.isWindows = this.platform === "win32";
				let s = "allowWindowsEscape";
				this.windowsPathsNoEscape = !!e.windowsPathsNoEscape || e[s] === !1, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, "/")), this.preserveMultipleSlashes = !!e.preserveMultipleSlashes, this.regexp = null, this.negate = !1, this.nonegate = !!e.nonegate, this.comment = !1, this.empty = !1, this.partial = !!e.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = e.windowsNoMagicRoot !== void 0 ? e.windowsNoMagicRoot : !!(this.isWindows && this.nocase), this.globSet = [], this.globParts = [], this.set = [], this.make();
			}
			hasMagic() {
				if (this.options.magicalBraces && this.set.length > 1) return !0;
				for (let t of this.set) for (let e of t) if (typeof e != "string") return !0;
				return !1;
			}
			debug(...t) {}
			make() {
				let t = this.pattern, e = this.options;
				if (!e.nocomment && t.charAt(0) === "#") {
					this.comment = !0;
					return;
				}
				if (!t) {
					this.empty = !0;
					return;
				}
				this.parseNegate(), this.globSet = [...new Set(this.braceExpand())], e.debug && (this.debug = (...r) => console.error(...r)), this.debug(this.pattern, this.globSet);
				let s = this.globSet.map((r) => this.slashSplit(r));
				this.globParts = this.preprocess(s), this.debug(this.pattern, this.globParts);
				let i = this.globParts.map((r, o, h) => {
					if (this.isWindows && this.windowsNoMagicRoot) {
						let a = r[0] === "" && r[1] === "" && (r[2] === "?" || !ve.test(r[2])) && !ve.test(r[3]), l = /^[a-z]:/i.test(r[0]);
						if (a) return [...r.slice(0, 4), ...r.slice(4).map((u) => this.parse(u))];
						if (l) return [r[0], ...r.slice(1).map((u) => this.parse(u))];
					}
					return r.map((a) => this.parse(a));
				});
				if (this.debug(this.pattern, i), this.set = i.filter((r) => r.indexOf(!1) === -1), this.isWindows) for (let r = 0; r < this.set.length; r++) {
					let o = this.set[r];
					o[0] === "" && o[1] === "" && this.globParts[r][2] === "?" && typeof o[3] == "string" && /^[a-z]:$/i.test(o[3]) && (o[2] = "?");
				}
				this.debug(this.pattern, this.set);
			}
			preprocess(t) {
				if (this.options.noglobstar) for (let s = 0; s < t.length; s++) for (let i = 0; i < t[s].length; i++) t[s][i] === "**" && (t[s][i] = "*");
				let { optimizationLevel: e = 1 } = this.options;
				return e >= 2 ? (t = this.firstPhasePreProcess(t), t = this.secondPhasePreProcess(t)) : e >= 1 ? t = this.levelOneOptimize(t) : t = this.adjascentGlobstarOptimize(t), t;
			}
			adjascentGlobstarOptimize(t) {
				return t.map((e) => {
					let s = -1;
					for (; (s = e.indexOf("**", s + 1)) !== -1;) {
						let i = s;
						for (; e[i + 1] === "**";) i++;
						i !== s && e.splice(s, i - s);
					}
					return e;
				});
			}
			levelOneOptimize(t) {
				return t.map((e) => (e = e.reduce((s, i) => {
					let r = s[s.length - 1];
					return i === "**" && r === "**" ? s : i === ".." && r && r !== ".." && r !== "." && r !== "**" ? (s.pop(), s) : (s.push(i), s);
				}, []), e.length === 0 ? [""] : e));
			}
			levelTwoFileOptimize(t) {
				Array.isArray(t) || (t = this.slashSplit(t));
				let e = !1;
				do {
					if (e = !1, !this.preserveMultipleSlashes) {
						for (let i = 1; i < t.length - 1; i++) {
							let r = t[i];
							i === 1 && r === "" && t[0] === "" || (r === "." || r === "") && (e = !0, t.splice(i, 1), i--);
						}
						t[0] === "." && t.length === 2 && (t[1] === "." || t[1] === "") && (e = !0, t.pop());
					}
					let s = 0;
					for (; (s = t.indexOf("..", s + 1)) !== -1;) {
						let i = t[s - 1];
						i && i !== "." && i !== ".." && i !== "**" && (e = !0, t.splice(s - 1, 2), s -= 2);
					}
				} while (e);
				return t.length === 0 ? [""] : t;
			}
			firstPhasePreProcess(t) {
				let e = !1;
				do {
					e = !1;
					for (let s of t) {
						let i = -1;
						for (; (i = s.indexOf("**", i + 1)) !== -1;) {
							let o = i;
							for (; s[o + 1] === "**";) o++;
							o > i && s.splice(i + 1, o - i);
							let h = s[i + 1], a = s[i + 2], l = s[i + 3];
							if (h !== ".." || !a || a === "." || a === ".." || !l || l === "." || l === "..") continue;
							e = !0, s.splice(i, 1);
							let u = s.slice(0);
							u[i] = "**", t.push(u), i--;
						}
						if (!this.preserveMultipleSlashes) {
							for (let o = 1; o < s.length - 1; o++) {
								let h = s[o];
								o === 1 && h === "" && s[0] === "" || (h === "." || h === "") && (e = !0, s.splice(o, 1), o--);
							}
							s[0] === "." && s.length === 2 && (s[1] === "." || s[1] === "") && (e = !0, s.pop());
						}
						let r = 0;
						for (; (r = s.indexOf("..", r + 1)) !== -1;) {
							let o = s[r - 1];
							if (o && o !== "." && o !== ".." && o !== "**") {
								e = !0;
								let a = r === 1 && s[r + 1] === "**" ? ["."] : [];
								s.splice(r - 1, 2, ...a), s.length === 0 && s.push(""), r -= 2;
							}
						}
					}
				} while (e);
				return t;
			}
			secondPhasePreProcess(t) {
				for (let e = 0; e < t.length - 1; e++) for (let s = e + 1; s < t.length; s++) {
					let i = this.partsMatch(t[e], t[s], !this.preserveMultipleSlashes);
					if (i) {
						t[e] = [], t[s] = i;
						break;
					}
				}
				return t.filter((e) => e.length);
			}
			partsMatch(t, e, s = !1) {
				let i = 0, r = 0, o = [], h = "";
				for (; i < t.length && r < e.length;) if (t[i] === e[r]) o.push(h === "b" ? e[r] : t[i]), i++, r++;
				else if (s && t[i] === "**" && e[r] === t[i + 1]) o.push(t[i]), i++;
				else if (s && e[r] === "**" && t[i] === e[r + 1]) o.push(e[r]), r++;
				else if (t[i] === "*" && e[r] && (this.options.dot || !e[r].startsWith(".")) && e[r] !== "**") {
					if (h === "b") return !1;
					h = "a", o.push(t[i]), i++, r++;
				} else if (e[r] === "*" && t[i] && (this.options.dot || !t[i].startsWith(".")) && t[i] !== "**") {
					if (h === "a") return !1;
					h = "b", o.push(e[r]), i++, r++;
				} else return !1;
				return t.length === e.length && o;
			}
			parseNegate() {
				if (this.nonegate) return;
				let t = this.pattern, e = !1, s = 0;
				for (let i = 0; i < t.length && t.charAt(i) === "!"; i++) e = !e, s++;
				s && (this.pattern = t.slice(s)), this.negate = e;
			}
			matchOne(t, e, s = !1) {
				let i = this.options;
				if (this.isWindows) {
					let p = typeof t[0] == "string" && /^[a-z]:$/i.test(t[0]), w = !p && t[0] === "" && t[1] === "" && t[2] === "?" && /^[a-z]:$/i.test(t[3]), g = typeof e[0] == "string" && /^[a-z]:$/i.test(e[0]), S = !g && e[0] === "" && e[1] === "" && e[2] === "?" && typeof e[3] == "string" && /^[a-z]:$/i.test(e[3]), E = w ? 3 : p ? 0 : void 0, y = S ? 3 : g ? 0 : void 0;
					if (typeof E == "number" && typeof y == "number") {
						let [b, z] = [t[E], e[y]];
						b.toLowerCase() === z.toLowerCase() && (e[y] = b, y > E ? e = e.slice(y) : E > y && (t = t.slice(E)));
					}
				}
				let { optimizationLevel: r = 1 } = this.options;
				r >= 2 && (t = this.levelTwoFileOptimize(t)), this.debug("matchOne", this, {
					file: t,
					pattern: e
				}), this.debug("matchOne", t.length, e.length);
				for (var o = 0, h = 0, a = t.length, l = e.length; o < a && h < l; o++, h++) {
					this.debug("matchOne loop");
					var u = e[h], c = t[o];
					if (this.debug(e, u, c), u === !1) return !1;
					if (u === A$2) {
						this.debug("GLOBSTAR", [
							e,
							u,
							c
						]);
						var d = o, f = h + 1;
						if (f === l) {
							for (this.debug("** at the end"); o < a; o++) if (t[o] === "." || t[o] === ".." || !i.dot && t[o].charAt(0) === ".") return !1;
							return !0;
						}
						for (; d < a;) {
							var m = t[d];
							if (this.debug(`
globstar while`, t, d, e, f, m), this.matchOne(t.slice(d), e.slice(f), s)) return this.debug("globstar found match!", d, a, m), !0;
							if (m === "." || m === ".." || !i.dot && m.charAt(0) === ".") {
								this.debug("dot detected!", t, d, e, f);
								break;
							}
							this.debug("globstar swallow a segment, and continue"), d++;
						}
						return !!(s && (this.debug(`
>>> no match, partial?`, t, d, e, f), d === a));
					}
					let p;
					if (typeof u == "string" ? (p = c === u, this.debug("string match", u, c, p)) : (p = u.test(c), this.debug("pattern match", u, c, p)), !p) return !1;
				}
				if (o === a && h === l) return !0;
				if (o === a) return s;
				if (h === l) return o === a - 1 && t[o] === "";
				throw new Error("wtf?");
			}
			braceExpand() {
				return ke(this.pattern, this.options);
			}
			parse(t) {
				at$1(t);
				let e = this.options;
				if (t === "**") return A$2;
				if (t === "") return "";
				let s, i = null;
				(s = t.match(js)) ? i = e.dot ? zs : Is : (s = t.match(Rs)) ? i = (e.nocase ? e.dot ? Ms : Ds : e.dot ? Fs : Os)(s[1]) : (s = t.match(Bs)) ? i = (e.nocase ? e.dot ? $s : Us : e.dot ? Gs : Hs)(s) : (s = t.match(Ns)) ? i = e.dot ? Ls : _s : (s = t.match(Ws)) && (i = Ps);
				let r = Q$1.fromGlob(t, this.options).toMMPattern();
				return i && typeof r == "object" && Reflect.defineProperty(r, "test", { value: i }), r;
			}
			makeRe() {
				if (this.regexp || this.regexp === !1) return this.regexp;
				let t = this.set;
				if (!t.length) return this.regexp = !1, this.regexp;
				let e = this.options, s = e.noglobstar ? Vs : e.dot ? Ys : Xs, i = new Set(e.nocase ? ["i"] : []), r = t.map((a) => {
					let l = a.map((c) => {
						if (c instanceof RegExp) for (let d of c.flags.split("")) i.add(d);
						return typeof c == "string" ? ei(c) : c === A$2 ? A$2 : c._src;
					});
					l.forEach((c, d) => {
						let f = l[d + 1], m = l[d - 1];
						c !== A$2 || m === A$2 || (m === void 0 ? f !== void 0 && f !== A$2 ? l[d + 1] = "(?:\\/|" + s + "\\/)?" + f : l[d] = s : f === void 0 ? l[d - 1] = m + "(?:\\/|\\/" + s + ")?" : f !== A$2 && (l[d - 1] = m + "(?:\\/|\\/" + s + "\\/)" + f, l[d + 1] = A$2));
					});
					let u = l.filter((c) => c !== A$2);
					if (this.partial && u.length >= 1) {
						let c = [];
						for (let d = 1; d <= u.length; d++) c.push(u.slice(0, d).join("/"));
						return "(?:" + c.join("|") + ")";
					}
					return u.join("/");
				}).join("|"), [o, h] = t.length > 1 ? ["(?:", ")"] : ["", ""];
				r = "^" + o + r + h + "$", this.partial && (r = "^(?:\\/|" + o + r.slice(1, -1) + h + ")$"), this.negate && (r = "^(?!" + r + ").+$");
				try {
					this.regexp = new RegExp(r, [...i].join(""));
				} catch {
					this.regexp = !1;
				}
				return this.regexp;
			}
			slashSplit(t) {
				return this.preserveMultipleSlashes ? t.split("/") : this.isWindows && /^\/\/[^\/]+/.test(t) ? ["", ...t.split(/\/+/)] : t.split(/\/+/);
			}
			match(t, e = this.partial) {
				if (this.debug("match", t, this.pattern), this.comment) return !1;
				if (this.empty) return t === "";
				if (t === "/" && e) return !0;
				let s = this.options;
				this.isWindows && (t = t.split("\\").join("/"));
				let i = this.slashSplit(t);
				this.debug(this.pattern, "split", i);
				let r = this.set;
				this.debug(this.pattern, "set", r);
				let o = i[i.length - 1];
				if (!o) for (let h = i.length - 2; !o && h >= 0; h--) o = i[h];
				for (let h = 0; h < r.length; h++) {
					let a = r[h], l = i;
					if (s.matchBase && a.length === 1 && (l = [o]), this.matchOne(l, a, e)) return s.flipNegate ? !0 : !this.negate;
				}
				return s.flipNegate ? !1 : this.negate;
			}
			static defaults(t) {
				return O$2.defaults(t).Minimatch;
			}
		};
		O$2.AST = Q$1;
		O$2.Minimatch = D$1;
		O$2.escape = tt$1;
		O$2.unescape = W$2;
		si = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date;
		Oe = /* @__PURE__ */ new Set();
		Vt = typeof process == "object" && process ? process : {};
		Fe = (n, t, e, s) => {
			typeof Vt.emitWarning == "function" ? Vt.emitWarning(n, t, e, s) : console.error(`[${e}] ${t}: ${n}`);
		};
		At$1 = globalThis.AbortController;
		Re = globalThis.AbortSignal;
		if (typeof At$1 > "u") {
			Re = class {
				onabort;
				_onabort = [];
				reason;
				aborted = !1;
				addEventListener(e, s) {
					this._onabort.push(s);
				}
			}, At$1 = class {
				constructor() {
					t();
				}
				signal = new Re();
				abort(e) {
					if (!this.signal.aborted) {
						this.signal.reason = e, this.signal.aborted = !0;
						for (let s of this.signal._onabort) s(e);
						this.signal.onabort?.(e);
					}
				}
			};
			let n = Vt.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1", t = () => {
				n && (n = !1, Fe("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t));
			};
		}
		ii = (n) => !Oe.has(n);
		q$1 = (n) => n && n === Math.floor(n) && n > 0 && isFinite(n);
		De = (n) => q$1(n) ? n <= Math.pow(2, 8) ? Uint8Array : n <= Math.pow(2, 16) ? Uint16Array : n <= Math.pow(2, 32) ? Uint32Array : n <= Number.MAX_SAFE_INTEGER ? Tt$1 : null : null;
		Tt$1 = class extends Array {
			constructor(n) {
				super(n), this.fill(0);
			}
		};
		ri = class ct {
			heap;
			length;
			static #t = !1;
			static create(t) {
				let e = De(t);
				if (!e) return [];
				ct.#t = !0;
				let s = new ct(t, e);
				return ct.#t = !1, s;
			}
			constructor(t, e) {
				if (!ct.#t) throw new TypeError("instantiate Stack using Stack.create(n)");
				this.heap = new e(t), this.length = 0;
			}
			push(t) {
				this.heap[this.length++] = t;
			}
			pop() {
				return this.heap[--this.length];
			}
		};
		ft$1 = class Me {
			#t;
			#s;
			#n;
			#r;
			#o;
			#S;
			#w;
			#c;
			get perf() {
				return this.#c;
			}
			ttl;
			ttlResolution;
			ttlAutopurge;
			updateAgeOnGet;
			updateAgeOnHas;
			allowStale;
			noDisposeOnSet;
			noUpdateTTL;
			maxEntrySize;
			sizeCalculation;
			noDeleteOnFetchRejection;
			noDeleteOnStaleGet;
			allowStaleOnFetchAbort;
			allowStaleOnFetchRejection;
			ignoreFetchAbort;
			#h;
			#u;
			#f;
			#a;
			#i;
			#d;
			#E;
			#b;
			#p;
			#R;
			#m;
			#C;
			#T;
			#g;
			#y;
			#x;
			#A;
			#e;
			#_;
			static unsafeExposeInternals(t) {
				return {
					starts: t.#T,
					ttls: t.#g,
					autopurgeTimers: t.#y,
					sizes: t.#C,
					keyMap: t.#f,
					keyList: t.#a,
					valList: t.#i,
					next: t.#d,
					prev: t.#E,
					get head() {
						return t.#b;
					},
					get tail() {
						return t.#p;
					},
					free: t.#R,
					isBackgroundFetch: (e) => t.#l(e),
					backgroundFetch: (e, s, i, r) => t.#U(e, s, i, r),
					moveToTail: (e) => t.#W(e),
					indexes: (e) => t.#F(e),
					rindexes: (e) => t.#D(e),
					isStale: (e) => t.#v(e)
				};
			}
			get max() {
				return this.#t;
			}
			get maxSize() {
				return this.#s;
			}
			get calculatedSize() {
				return this.#u;
			}
			get size() {
				return this.#h;
			}
			get fetchMethod() {
				return this.#S;
			}
			get memoMethod() {
				return this.#w;
			}
			get dispose() {
				return this.#n;
			}
			get onInsert() {
				return this.#r;
			}
			get disposeAfter() {
				return this.#o;
			}
			constructor(t) {
				let { max: e = 0, ttl: s, ttlResolution: i = 1, ttlAutopurge: r, updateAgeOnGet: o, updateAgeOnHas: h, allowStale: a, dispose: l, onInsert: u, disposeAfter: c, noDisposeOnSet: d, noUpdateTTL: f, maxSize: m = 0, maxEntrySize: p = 0, sizeCalculation: w, fetchMethod: g, memoMethod: S, noDeleteOnFetchRejection: E, noDeleteOnStaleGet: y, allowStaleOnFetchRejection: b, allowStaleOnFetchAbort: z, ignoreFetchAbort: $, perf: J } = t;
				if (J !== void 0 && typeof J?.now != "function") throw new TypeError("perf option must have a now() method if specified");
				if (this.#c = J ?? si, e !== 0 && !q$1(e)) throw new TypeError("max option must be a nonnegative integer");
				let Z = e ? De(e) : Array;
				if (!Z) throw new Error("invalid max value: " + e);
				if (this.#t = e, this.#s = m, this.maxEntrySize = p || this.#s, this.sizeCalculation = w, this.sizeCalculation) {
					if (!this.#s && !this.maxEntrySize) throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
					if (typeof this.sizeCalculation != "function") throw new TypeError("sizeCalculation set to non-function");
				}
				if (S !== void 0 && typeof S != "function") throw new TypeError("memoMethod must be a function if defined");
				if (this.#w = S, g !== void 0 && typeof g != "function") throw new TypeError("fetchMethod must be a function if specified");
				if (this.#S = g, this.#A = !!g, this.#f = /* @__PURE__ */ new Map(), this.#a = new Array(e).fill(void 0), this.#i = new Array(e).fill(void 0), this.#d = new Z(e), this.#E = new Z(e), this.#b = 0, this.#p = 0, this.#R = ri.create(e), this.#h = 0, this.#u = 0, typeof l == "function" && (this.#n = l), typeof u == "function" && (this.#r = u), typeof c == "function" ? (this.#o = c, this.#m = []) : (this.#o = void 0, this.#m = void 0), this.#x = !!this.#n, this.#_ = !!this.#r, this.#e = !!this.#o, this.noDisposeOnSet = !!d, this.noUpdateTTL = !!f, this.noDeleteOnFetchRejection = !!E, this.allowStaleOnFetchRejection = !!b, this.allowStaleOnFetchAbort = !!z, this.ignoreFetchAbort = !!$, this.maxEntrySize !== 0) {
					if (this.#s !== 0 && !q$1(this.#s)) throw new TypeError("maxSize must be a positive integer if specified");
					if (!q$1(this.maxEntrySize)) throw new TypeError("maxEntrySize must be a positive integer if specified");
					this.#G();
				}
				if (this.allowStale = !!a, this.noDeleteOnStaleGet = !!y, this.updateAgeOnGet = !!o, this.updateAgeOnHas = !!h, this.ttlResolution = q$1(i) || i === 0 ? i : 1, this.ttlAutopurge = !!r, this.ttl = s || 0, this.ttl) {
					if (!q$1(this.ttl)) throw new TypeError("ttl must be a positive integer if specified");
					this.#M();
				}
				if (this.#t === 0 && this.ttl === 0 && this.#s === 0) throw new TypeError("At least one of max, maxSize, or ttl is required");
				if (!this.ttlAutopurge && !this.#t && !this.#s) {
					let $t = "LRU_CACHE_UNBOUNDED";
					ii($t) && (Oe.add($t), Fe("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", $t, Me));
				}
			}
			getRemainingTTL(t) {
				return this.#f.has(t) ? 1 / 0 : 0;
			}
			#M() {
				let t = new Tt$1(this.#t), e = new Tt$1(this.#t);
				this.#g = t, this.#T = e;
				let s = this.ttlAutopurge ? new Array(this.#t) : void 0;
				this.#y = s, this.#j = (o, h, a = this.#c.now()) => {
					if (e[o] = h !== 0 ? a : 0, t[o] = h, s?.[o] && (clearTimeout(s[o]), s[o] = void 0), h !== 0 && s) {
						let l = setTimeout(() => {
							this.#v(o) && this.#O(this.#a[o], "expire");
						}, h + 1);
						l.unref && l.unref(), s[o] = l;
					}
				}, this.#k = (o) => {
					e[o] = t[o] !== 0 ? this.#c.now() : 0;
				}, this.#N = (o, h) => {
					if (t[h]) {
						let a = t[h], l = e[h];
						if (!a || !l) return;
						o.ttl = a, o.start = l, o.now = i || r();
						o.remainingTTL = a - (o.now - l);
					}
				};
				let i = 0, r = () => {
					let o = this.#c.now();
					if (this.ttlResolution > 0) {
						i = o;
						let h = setTimeout(() => i = 0, this.ttlResolution);
						h.unref && h.unref();
					}
					return o;
				};
				this.getRemainingTTL = (o) => {
					let h = this.#f.get(o);
					if (h === void 0) return 0;
					let a = t[h], l = e[h];
					if (!a || !l) return 1 / 0;
					return a - ((i || r()) - l);
				}, this.#v = (o) => {
					let h = e[o], a = t[o];
					return !!a && !!h && (i || r()) - h > a;
				};
			}
			#k = () => {};
			#N = () => {};
			#j = () => {};
			#v = () => !1;
			#G() {
				let t = new Tt$1(this.#t);
				this.#u = 0, this.#C = t, this.#P = (e) => {
					this.#u -= t[e], t[e] = 0;
				}, this.#I = (e, s, i, r) => {
					if (this.#l(s)) return 0;
					if (!q$1(i)) if (r) {
						if (typeof r != "function") throw new TypeError("sizeCalculation must be a function");
						if (i = r(s, e), !q$1(i)) throw new TypeError("sizeCalculation return invalid (expect positive integer)");
					} else throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
					return i;
				}, this.#L = (e, s, i) => {
					if (t[e] = s, this.#s) {
						let r = this.#s - t[e];
						for (; this.#u > r;) this.#B(!0);
					}
					this.#u += t[e], i && (i.entrySize = s, i.totalCalculatedSize = this.#u);
				};
			}
			#P = (t) => {};
			#L = (t, e, s) => {};
			#I = (t, e, s, i) => {
				if (s || i) throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
				return 0;
			};
			*#F({ allowStale: t = this.allowStale } = {}) {
				if (this.#h) for (let e = this.#p; !(!this.#z(e) || ((t || !this.#v(e)) && (yield e), e === this.#b));) e = this.#E[e];
			}
			*#D({ allowStale: t = this.allowStale } = {}) {
				if (this.#h) for (let e = this.#b; !(!this.#z(e) || ((t || !this.#v(e)) && (yield e), e === this.#p));) e = this.#d[e];
			}
			#z(t) {
				return t !== void 0 && this.#f.get(this.#a[t]) === t;
			}
			*entries() {
				for (let t of this.#F()) this.#i[t] !== void 0 && this.#a[t] !== void 0 && !this.#l(this.#i[t]) && (yield [this.#a[t], this.#i[t]]);
			}
			*rentries() {
				for (let t of this.#D()) this.#i[t] !== void 0 && this.#a[t] !== void 0 && !this.#l(this.#i[t]) && (yield [this.#a[t], this.#i[t]]);
			}
			*keys() {
				for (let t of this.#F()) {
					let e = this.#a[t];
					e !== void 0 && !this.#l(this.#i[t]) && (yield e);
				}
			}
			*rkeys() {
				for (let t of this.#D()) {
					let e = this.#a[t];
					e !== void 0 && !this.#l(this.#i[t]) && (yield e);
				}
			}
			*values() {
				for (let t of this.#F()) this.#i[t] !== void 0 && !this.#l(this.#i[t]) && (yield this.#i[t]);
			}
			*rvalues() {
				for (let t of this.#D()) this.#i[t] !== void 0 && !this.#l(this.#i[t]) && (yield this.#i[t]);
			}
			[Symbol.iterator]() {
				return this.entries();
			}
			[Symbol.toStringTag] = "LRUCache";
			find(t, e = {}) {
				for (let s of this.#F()) {
					let i = this.#i[s], r = this.#l(i) ? i.__staleWhileFetching : i;
					if (r !== void 0 && t(r, this.#a[s], this)) return this.get(this.#a[s], e);
				}
			}
			forEach(t, e = this) {
				for (let s of this.#F()) {
					let i = this.#i[s], r = this.#l(i) ? i.__staleWhileFetching : i;
					r !== void 0 && t.call(e, r, this.#a[s], this);
				}
			}
			rforEach(t, e = this) {
				for (let s of this.#D()) {
					let i = this.#i[s], r = this.#l(i) ? i.__staleWhileFetching : i;
					r !== void 0 && t.call(e, r, this.#a[s], this);
				}
			}
			purgeStale() {
				let t = !1;
				for (let e of this.#D({ allowStale: !0 })) this.#v(e) && (this.#O(this.#a[e], "expire"), t = !0);
				return t;
			}
			info(t) {
				let e = this.#f.get(t);
				if (e === void 0) return;
				let s = this.#i[e], i = this.#l(s) ? s.__staleWhileFetching : s;
				if (i === void 0) return;
				let r = { value: i };
				if (this.#g && this.#T) {
					let o = this.#g[e], h = this.#T[e];
					if (o && h) r.ttl = o - (this.#c.now() - h), r.start = Date.now();
				}
				return this.#C && (r.size = this.#C[e]), r;
			}
			dump() {
				let t = [];
				for (let e of this.#F({ allowStale: !0 })) {
					let s = this.#a[e], i = this.#i[e], r = this.#l(i) ? i.__staleWhileFetching : i;
					if (r === void 0 || s === void 0) continue;
					let o = { value: r };
					if (this.#g && this.#T) {
						o.ttl = this.#g[e];
						let h = this.#c.now() - this.#T[e];
						o.start = Math.floor(Date.now() - h);
					}
					this.#C && (o.size = this.#C[e]), t.unshift([s, o]);
				}
				return t;
			}
			load(t) {
				this.clear();
				for (let [e, s] of t) {
					if (s.start) {
						let i = Date.now() - s.start;
						s.start = this.#c.now() - i;
					}
					this.set(e, s.value, s);
				}
			}
			set(t, e, s = {}) {
				if (e === void 0) return this.delete(t), this;
				let { ttl: i = this.ttl, start: r, noDisposeOnSet: o = this.noDisposeOnSet, sizeCalculation: h = this.sizeCalculation, status: a } = s, { noUpdateTTL: l = this.noUpdateTTL } = s, u = this.#I(t, e, s.size || 0, h);
				if (this.maxEntrySize && u > this.maxEntrySize) return a && (a.set = "miss", a.maxEntrySizeExceeded = !0), this.#O(t, "set"), this;
				let c = this.#h === 0 ? void 0 : this.#f.get(t);
				if (c === void 0) c = this.#h === 0 ? this.#p : this.#R.length !== 0 ? this.#R.pop() : this.#h === this.#t ? this.#B(!1) : this.#h, this.#a[c] = t, this.#i[c] = e, this.#f.set(t, c), this.#d[this.#p] = c, this.#E[c] = this.#p, this.#p = c, this.#h++, this.#L(c, u, a), a && (a.set = "add"), l = !1, this.#_ && this.#r?.(e, t, "add");
				else {
					this.#W(c);
					let d = this.#i[c];
					if (e !== d) {
						if (this.#A && this.#l(d)) {
							d.__abortController.abort(/* @__PURE__ */ new Error("replaced"));
							let { __staleWhileFetching: f } = d;
							f !== void 0 && !o && (this.#x && this.#n?.(f, t, "set"), this.#e && this.#m?.push([
								f,
								t,
								"set"
							]));
						} else o || (this.#x && this.#n?.(d, t, "set"), this.#e && this.#m?.push([
							d,
							t,
							"set"
						]));
						if (this.#P(c), this.#L(c, u, a), this.#i[c] = e, a) {
							a.set = "replace";
							let f = d && this.#l(d) ? d.__staleWhileFetching : d;
							f !== void 0 && (a.oldValue = f);
						}
					} else a && (a.set = "update");
					this.#_ && this.onInsert?.(e, t, e === d ? "update" : "replace");
				}
				if (i !== 0 && !this.#g && this.#M(), this.#g && (l || this.#j(c, i, r), a && this.#N(a, c)), !o && this.#e && this.#m) {
					let d = this.#m, f;
					for (; f = d?.shift();) this.#o?.(...f);
				}
				return this;
			}
			pop() {
				try {
					for (; this.#h;) {
						let t = this.#i[this.#b];
						if (this.#B(!0), this.#l(t)) {
							if (t.__staleWhileFetching) return t.__staleWhileFetching;
						} else if (t !== void 0) return t;
					}
				} finally {
					if (this.#e && this.#m) {
						let t = this.#m, e;
						for (; e = t?.shift();) this.#o?.(...e);
					}
				}
			}
			#B(t) {
				let e = this.#b, s = this.#a[e], i = this.#i[e];
				return this.#A && this.#l(i) ? i.__abortController.abort(/* @__PURE__ */ new Error("evicted")) : (this.#x || this.#e) && (this.#x && this.#n?.(i, s, "evict"), this.#e && this.#m?.push([
					i,
					s,
					"evict"
				])), this.#P(e), this.#y?.[e] && (clearTimeout(this.#y[e]), this.#y[e] = void 0), t && (this.#a[e] = void 0, this.#i[e] = void 0, this.#R.push(e)), this.#h === 1 ? (this.#b = this.#p = 0, this.#R.length = 0) : this.#b = this.#d[e], this.#f.delete(s), this.#h--, e;
			}
			has(t, e = {}) {
				let { updateAgeOnHas: s = this.updateAgeOnHas, status: i } = e, r = this.#f.get(t);
				if (r !== void 0) {
					let o = this.#i[r];
					if (this.#l(o) && o.__staleWhileFetching === void 0) return !1;
					if (this.#v(r)) i && (i.has = "stale", this.#N(i, r));
					else return s && this.#k(r), i && (i.has = "hit", this.#N(i, r)), !0;
				} else i && (i.has = "miss");
				return !1;
			}
			peek(t, e = {}) {
				let { allowStale: s = this.allowStale } = e, i = this.#f.get(t);
				if (i === void 0 || !s && this.#v(i)) return;
				let r = this.#i[i];
				return this.#l(r) ? r.__staleWhileFetching : r;
			}
			#U(t, e, s, i) {
				let r = e === void 0 ? void 0 : this.#i[e];
				if (this.#l(r)) return r;
				let o = new At$1(), { signal: h } = s;
				h?.addEventListener("abort", () => o.abort(h.reason), { signal: o.signal });
				let a = {
					signal: o.signal,
					options: s,
					context: i
				}, l = (p, w = !1) => {
					let { aborted: g } = o.signal, S = s.ignoreFetchAbort && p !== void 0, E = s.ignoreFetchAbort || !!(s.allowStaleOnFetchAbort && p !== void 0);
					if (s.status && (g && !w ? (s.status.fetchAborted = !0, s.status.fetchError = o.signal.reason, S && (s.status.fetchAbortIgnored = !0)) : s.status.fetchResolved = !0), g && !S && !w) return c(o.signal.reason, E);
					let y = f, b = this.#i[e];
					return (b === f || S && w && b === void 0) && (p === void 0 ? y.__staleWhileFetching !== void 0 ? this.#i[e] = y.__staleWhileFetching : this.#O(t, "fetch") : (s.status && (s.status.fetchUpdated = !0), this.set(t, p, a.options))), p;
				}, u = (p) => (s.status && (s.status.fetchRejected = !0, s.status.fetchError = p), c(p, !1)), c = (p, w) => {
					let { aborted: g } = o.signal, S = g && s.allowStaleOnFetchAbort, E = S || s.allowStaleOnFetchRejection, y = E || s.noDeleteOnFetchRejection, b = f;
					if (this.#i[e] === f && (!y || !w && b.__staleWhileFetching === void 0 ? this.#O(t, "fetch") : S || (this.#i[e] = b.__staleWhileFetching)), E) return s.status && b.__staleWhileFetching !== void 0 && (s.status.returnedStale = !0), b.__staleWhileFetching;
					if (b.__returned === b) throw p;
				}, d = (p, w) => {
					let g = this.#S?.(t, r, a);
					g && g instanceof Promise && g.then((S) => p(S === void 0 ? void 0 : S), w), o.signal.addEventListener("abort", () => {
						(!s.ignoreFetchAbort || s.allowStaleOnFetchAbort) && (p(void 0), s.allowStaleOnFetchAbort && (p = (S) => l(S, !0)));
					});
				};
				s.status && (s.status.fetchDispatched = !0);
				let f = new Promise(d).then(l, u), m = Object.assign(f, {
					__abortController: o,
					__staleWhileFetching: r,
					__returned: void 0
				});
				return e === void 0 ? (this.set(t, m, {
					...a.options,
					status: void 0
				}), e = this.#f.get(t)) : this.#i[e] = m, m;
			}
			#l(t) {
				if (!this.#A) return !1;
				let e = t;
				return !!e && e instanceof Promise && e.hasOwnProperty("__staleWhileFetching") && e.__abortController instanceof At$1;
			}
			async fetch(t, e = {}) {
				let { allowStale: s = this.allowStale, updateAgeOnGet: i = this.updateAgeOnGet, noDeleteOnStaleGet: r = this.noDeleteOnStaleGet, ttl: o = this.ttl, noDisposeOnSet: h = this.noDisposeOnSet, size: a = 0, sizeCalculation: l = this.sizeCalculation, noUpdateTTL: u = this.noUpdateTTL, noDeleteOnFetchRejection: c = this.noDeleteOnFetchRejection, allowStaleOnFetchRejection: d = this.allowStaleOnFetchRejection, ignoreFetchAbort: f = this.ignoreFetchAbort, allowStaleOnFetchAbort: m = this.allowStaleOnFetchAbort, context: p, forceRefresh: w = !1, status: g, signal: S } = e;
				if (!this.#A) return g && (g.fetch = "get"), this.get(t, {
					allowStale: s,
					updateAgeOnGet: i,
					noDeleteOnStaleGet: r,
					status: g
				});
				let E = {
					allowStale: s,
					updateAgeOnGet: i,
					noDeleteOnStaleGet: r,
					ttl: o,
					noDisposeOnSet: h,
					size: a,
					sizeCalculation: l,
					noUpdateTTL: u,
					noDeleteOnFetchRejection: c,
					allowStaleOnFetchRejection: d,
					allowStaleOnFetchAbort: m,
					ignoreFetchAbort: f,
					status: g,
					signal: S
				}, y = this.#f.get(t);
				if (y === void 0) {
					g && (g.fetch = "miss");
					let b = this.#U(t, y, E, p);
					return b.__returned = b;
				} else {
					let b = this.#i[y];
					if (this.#l(b)) {
						let Z = s && b.__staleWhileFetching !== void 0;
						return g && (g.fetch = "inflight", Z && (g.returnedStale = !0)), Z ? b.__staleWhileFetching : b.__returned = b;
					}
					let z = this.#v(y);
					if (!w && !z) return g && (g.fetch = "hit"), this.#W(y), i && this.#k(y), g && this.#N(g, y), b;
					let $ = this.#U(t, y, E, p), J = $.__staleWhileFetching !== void 0 && s;
					return g && (g.fetch = z ? "stale" : "refresh", J && z && (g.returnedStale = !0)), J ? $.__staleWhileFetching : $.__returned = $;
				}
			}
			async forceFetch(t, e = {}) {
				let s = await this.fetch(t, e);
				if (s === void 0) throw new Error("fetch() returned undefined");
				return s;
			}
			memo(t, e = {}) {
				let s = this.#w;
				if (!s) throw new Error("no memoMethod provided to constructor");
				let { context: i, forceRefresh: r, ...o } = e, h = this.get(t, o);
				if (!r && h !== void 0) return h;
				let a = s(t, h, {
					options: o,
					context: i
				});
				return this.set(t, a, o), a;
			}
			get(t, e = {}) {
				let { allowStale: s = this.allowStale, updateAgeOnGet: i = this.updateAgeOnGet, noDeleteOnStaleGet: r = this.noDeleteOnStaleGet, status: o } = e, h = this.#f.get(t);
				if (h !== void 0) {
					let a = this.#i[h], l = this.#l(a);
					return o && this.#N(o, h), this.#v(h) ? (o && (o.get = "stale"), l ? (o && s && a.__staleWhileFetching !== void 0 && (o.returnedStale = !0), s ? a.__staleWhileFetching : void 0) : (r || this.#O(t, "expire"), o && s && (o.returnedStale = !0), s ? a : void 0)) : (o && (o.get = "hit"), l ? a.__staleWhileFetching : (this.#W(h), i && this.#k(h), a));
				} else o && (o.get = "miss");
			}
			#$(t, e) {
				this.#E[e] = t, this.#d[t] = e;
			}
			#W(t) {
				t !== this.#p && (t === this.#b ? this.#b = this.#d[t] : this.#$(this.#E[t], this.#d[t]), this.#$(this.#p, t), this.#p = t);
			}
			delete(t) {
				return this.#O(t, "delete");
			}
			#O(t, e) {
				let s = !1;
				if (this.#h !== 0) {
					let i = this.#f.get(t);
					if (i !== void 0) if (this.#y?.[i] && (clearTimeout(this.#y?.[i]), this.#y[i] = void 0), s = !0, this.#h === 1) this.#H(e);
					else {
						this.#P(i);
						let r = this.#i[i];
						if (this.#l(r) ? r.__abortController.abort(/* @__PURE__ */ new Error("deleted")) : (this.#x || this.#e) && (this.#x && this.#n?.(r, t, e), this.#e && this.#m?.push([
							r,
							t,
							e
						])), this.#f.delete(t), this.#a[i] = void 0, this.#i[i] = void 0, i === this.#p) this.#p = this.#E[i];
						else if (i === this.#b) this.#b = this.#d[i];
						else {
							let o = this.#E[i];
							this.#d[o] = this.#d[i];
							let h = this.#d[i];
							this.#E[h] = this.#E[i];
						}
						this.#h--, this.#R.push(i);
					}
				}
				if (this.#e && this.#m?.length) {
					let i = this.#m, r;
					for (; r = i?.shift();) this.#o?.(...r);
				}
				return s;
			}
			clear() {
				return this.#H("delete");
			}
			#H(t) {
				for (let e of this.#D({ allowStale: !0 })) {
					let s = this.#i[e];
					if (this.#l(s)) s.__abortController.abort(/* @__PURE__ */ new Error("deleted"));
					else {
						let i = this.#a[e];
						this.#x && this.#n?.(s, i, t), this.#e && this.#m?.push([
							s,
							i,
							t
						]);
					}
				}
				if (this.#f.clear(), this.#i.fill(void 0), this.#a.fill(void 0), this.#g && this.#T) {
					this.#g.fill(0), this.#T.fill(0);
					for (let e of this.#y ?? []) e !== void 0 && clearTimeout(e);
					this.#y?.fill(void 0);
				}
				if (this.#C && this.#C.fill(0), this.#b = 0, this.#p = 0, this.#R.length = 0, this.#u = 0, this.#h = 0, this.#e && this.#m) {
					let e = this.#m, s;
					for (; s = e?.shift();) this.#o?.(...s);
				}
			}
		};
		Ne = typeof process == "object" && process ? process : {
			stdout: null,
			stderr: null
		};
		oi = (n) => !!n && typeof n == "object" && (n instanceof V$2 || n instanceof import___vite_browser_external$68.default || hi(n) || ai(n));
		hi = (n) => !!n && typeof n == "object" && n instanceof import___vite_browser_external$67.EventEmitter && typeof n.pipe == "function" && n.pipe !== import___vite_browser_external$68.default.Writable.prototype.pipe;
		ai = (n) => !!n && typeof n == "object" && n instanceof import___vite_browser_external$67.EventEmitter && typeof n.write == "function" && typeof n.end == "function";
		G$2 = Symbol("EOF");
		H$2 = Symbol("maybeEmitEnd");
		K$2 = Symbol("emittedEnd");
		kt$1 = Symbol("emittingEnd");
		ut$1 = Symbol("emittedError");
		Rt$1 = Symbol("closed");
		_e = Symbol("read");
		Ot$1 = Symbol("flush");
		Le = Symbol("flushChunk");
		P$2 = Symbol("encoding");
		et$1 = Symbol("decoder");
		v$2 = Symbol("flowing");
		dt$1 = Symbol("paused");
		st$1 = Symbol("resume");
		C$1 = Symbol("buffer");
		F$1 = Symbol("pipes");
		T$2 = Symbol("bufferLength");
		Yt = Symbol("bufferPush");
		Ft$1 = Symbol("bufferShift");
		k$2 = Symbol("objectMode");
		x$1 = Symbol("destroyed");
		Xt = Symbol("error");
		Jt = Symbol("emitData");
		We = Symbol("emitEnd");
		Zt = Symbol("emitEnd2");
		B$1 = Symbol("async");
		Qt = Symbol("abort");
		Dt$1 = Symbol("aborted");
		pt$1 = Symbol("signal");
		Y$2 = Symbol("dataListeners");
		M$2 = Symbol("discarded");
		mt$1 = (n) => Promise.resolve().then(n);
		li = (n) => n();
		ci = (n) => n === "end" || n === "finish" || n === "prefinish";
		fi = (n) => n instanceof ArrayBuffer || !!n && typeof n == "object" && n.constructor && n.constructor.name === "ArrayBuffer" && n.byteLength >= 0;
		ui = (n) => !Buffer.isBuffer(n) && ArrayBuffer.isView(n);
		Mt$1 = class {
			src;
			dest;
			opts;
			ondrain;
			constructor(t, e, s) {
				this.src = t, this.dest = e, this.opts = s, this.ondrain = () => t[st$1](), this.dest.on("drain", this.ondrain);
			}
			unpipe() {
				this.dest.removeListener("drain", this.ondrain);
			}
			proxyErrors(t) {}
			end() {
				this.unpipe(), this.opts.end && this.dest.end();
			}
		};
		te = class extends Mt$1 {
			unpipe() {
				this.src.removeListener("error", this.proxyErrors), super.unpipe();
			}
			constructor(t, e, s) {
				super(t, e, s), this.proxyErrors = (i) => this.dest.emit("error", i), t.on("error", this.proxyErrors);
			}
		};
		di = (n) => !!n.objectMode;
		pi = (n) => !n.objectMode && !!n.encoding && n.encoding !== "buffer";
		V$2 = class extends import___vite_browser_external$67.EventEmitter {
			[v$2] = !1;
			[dt$1] = !1;
			[F$1] = [];
			[C$1] = [];
			[k$2];
			[P$2];
			[B$1];
			[et$1];
			[G$2] = !1;
			[K$2] = !1;
			[kt$1] = !1;
			[Rt$1] = !1;
			[ut$1] = null;
			[T$2] = 0;
			[x$1] = !1;
			[pt$1];
			[Dt$1] = !1;
			[Y$2] = 0;
			[M$2] = !1;
			writable = !0;
			readable = !0;
			constructor(...t) {
				let e = t[0] || {};
				if (super(), e.objectMode && typeof e.encoding == "string") throw new TypeError("Encoding and objectMode may not be used together");
				di(e) ? (this[k$2] = !0, this[P$2] = null) : pi(e) ? (this[P$2] = e.encoding, this[k$2] = !1) : (this[k$2] = !1, this[P$2] = null), this[B$1] = !!e.async, this[et$1] = this[P$2] ? new import___vite_browser_external$69.StringDecoder(this[P$2]) : null, e && e.debugExposeBuffer === !0 && Object.defineProperty(this, "buffer", { get: () => this[C$1] }), e && e.debugExposePipes === !0 && Object.defineProperty(this, "pipes", { get: () => this[F$1] });
				let { signal: s } = e;
				s && (this[pt$1] = s, s.aborted ? this[Qt]() : s.addEventListener("abort", () => this[Qt]()));
			}
			get bufferLength() {
				return this[T$2];
			}
			get encoding() {
				return this[P$2];
			}
			set encoding(t) {
				throw new Error("Encoding must be set at instantiation time");
			}
			setEncoding(t) {
				throw new Error("Encoding must be set at instantiation time");
			}
			get objectMode() {
				return this[k$2];
			}
			set objectMode(t) {
				throw new Error("objectMode must be set at instantiation time");
			}
			get async() {
				return this[B$1];
			}
			set async(t) {
				this[B$1] = this[B$1] || !!t;
			}
			[Qt]() {
				this[Dt$1] = !0, this.emit("abort", this[pt$1]?.reason), this.destroy(this[pt$1]?.reason);
			}
			get aborted() {
				return this[Dt$1];
			}
			set aborted(t) {}
			write(t, e, s) {
				if (this[Dt$1]) return !1;
				if (this[G$2]) throw new Error("write after end");
				if (this[x$1]) return this.emit("error", Object.assign(/* @__PURE__ */ new Error("Cannot call write after a stream was destroyed"), { code: "ERR_STREAM_DESTROYED" })), !0;
				typeof e == "function" && (s = e, e = "utf8"), e || (e = "utf8");
				let i = this[B$1] ? mt$1 : li;
				if (!this[k$2] && !Buffer.isBuffer(t)) {
					if (ui(t)) t = Buffer.from(t.buffer, t.byteOffset, t.byteLength);
					else if (fi(t)) t = Buffer.from(t);
					else if (typeof t != "string") throw new Error("Non-contiguous data written to non-objectMode stream");
				}
				return this[k$2] ? (this[v$2] && this[T$2] !== 0 && this[Ot$1](!0), this[v$2] ? this.emit("data", t) : this[Yt](t), this[T$2] !== 0 && this.emit("readable"), s && i(s), this[v$2]) : t.length ? (typeof t == "string" && (e !== this[P$2] || this[et$1]?.lastNeed) && (t = Buffer.from(t, e)), Buffer.isBuffer(t) && this[P$2] && (t = this[et$1].write(t)), this[v$2] && this[T$2] !== 0 && this[Ot$1](!0), this[v$2] ? this.emit("data", t) : this[Yt](t), this[T$2] !== 0 && this.emit("readable"), s && i(s), this[v$2]) : (this[T$2] !== 0 && this.emit("readable"), s && i(s), this[v$2]);
			}
			read(t) {
				if (this[x$1]) return null;
				if (this[M$2] = !1, this[T$2] === 0 || t === 0 || t && t > this[T$2]) return this[H$2](), null;
				this[k$2] && (t = null), this[C$1].length > 1 && !this[k$2] && (this[C$1] = [this[P$2] ? this[C$1].join("") : Buffer.concat(this[C$1], this[T$2])]);
				let e = this[_e](t || null, this[C$1][0]);
				return this[H$2](), e;
			}
			[_e](t, e) {
				if (this[k$2]) this[Ft$1]();
				else {
					let s = e;
					t === s.length || t === null ? this[Ft$1]() : typeof s == "string" ? (this[C$1][0] = s.slice(t), e = s.slice(0, t), this[T$2] -= t) : (this[C$1][0] = s.subarray(t), e = s.subarray(0, t), this[T$2] -= t);
				}
				return this.emit("data", e), !this[C$1].length && !this[G$2] && this.emit("drain"), e;
			}
			end(t, e, s) {
				return typeof t == "function" && (s = t, t = void 0), typeof e == "function" && (s = e, e = "utf8"), t !== void 0 && this.write(t, e), s && this.once("end", s), this[G$2] = !0, this.writable = !1, (this[v$2] || !this[dt$1]) && this[H$2](), this;
			}
			[st$1]() {
				this[x$1] || (!this[Y$2] && !this[F$1].length && (this[M$2] = !0), this[dt$1] = !1, this[v$2] = !0, this.emit("resume"), this[C$1].length ? this[Ot$1]() : this[G$2] ? this[H$2]() : this.emit("drain"));
			}
			resume() {
				return this[st$1]();
			}
			pause() {
				this[v$2] = !1, this[dt$1] = !0, this[M$2] = !1;
			}
			get destroyed() {
				return this[x$1];
			}
			get flowing() {
				return this[v$2];
			}
			get paused() {
				return this[dt$1];
			}
			[Yt](t) {
				this[k$2] ? this[T$2] += 1 : this[T$2] += t.length, this[C$1].push(t);
			}
			[Ft$1]() {
				return this[k$2] ? this[T$2] -= 1 : this[T$2] -= this[C$1][0].length, this[C$1].shift();
			}
			[Ot$1](t = !1) {
				do;
				while (this[Le](this[Ft$1]()) && this[C$1].length);
				!t && !this[C$1].length && !this[G$2] && this.emit("drain");
			}
			[Le](t) {
				return this.emit("data", t), this[v$2];
			}
			pipe(t, e) {
				if (this[x$1]) return t;
				this[M$2] = !1;
				let s = this[K$2];
				return e = e || {}, t === Ne.stdout || t === Ne.stderr ? e.end = !1 : e.end = e.end !== !1, e.proxyErrors = !!e.proxyErrors, s ? e.end && t.end() : (this[F$1].push(e.proxyErrors ? new te(this, t, e) : new Mt$1(this, t, e)), this[B$1] ? mt$1(() => this[st$1]()) : this[st$1]()), t;
			}
			unpipe(t) {
				let e = this[F$1].find((s) => s.dest === t);
				e && (this[F$1].length === 1 ? (this[v$2] && this[Y$2] === 0 && (this[v$2] = !1), this[F$1] = []) : this[F$1].splice(this[F$1].indexOf(e), 1), e.unpipe());
			}
			addListener(t, e) {
				return this.on(t, e);
			}
			on(t, e) {
				let s = super.on(t, e);
				if (t === "data") this[M$2] = !1, this[Y$2]++, !this[F$1].length && !this[v$2] && this[st$1]();
				else if (t === "readable" && this[T$2] !== 0) super.emit("readable");
				else if (ci(t) && this[K$2]) super.emit(t), this.removeAllListeners(t);
				else if (t === "error" && this[ut$1]) {
					let i = e;
					this[B$1] ? mt$1(() => i.call(this, this[ut$1])) : i.call(this, this[ut$1]);
				}
				return s;
			}
			removeListener(t, e) {
				return this.off(t, e);
			}
			off(t, e) {
				let s = super.off(t, e);
				return t === "data" && (this[Y$2] = this.listeners("data").length, this[Y$2] === 0 && !this[M$2] && !this[F$1].length && (this[v$2] = !1)), s;
			}
			removeAllListeners(t) {
				let e = super.removeAllListeners(t);
				return (t === "data" || t === void 0) && (this[Y$2] = 0, !this[M$2] && !this[F$1].length && (this[v$2] = !1)), e;
			}
			get emittedEnd() {
				return this[K$2];
			}
			[H$2]() {
				!this[kt$1] && !this[K$2] && !this[x$1] && this[C$1].length === 0 && this[G$2] && (this[kt$1] = !0, this.emit("end"), this.emit("prefinish"), this.emit("finish"), this[Rt$1] && this.emit("close"), this[kt$1] = !1);
			}
			emit(t, ...e) {
				let s = e[0];
				if (t !== "error" && t !== "close" && t !== x$1 && this[x$1]) return !1;
				if (t === "data") return !this[k$2] && !s ? !1 : this[B$1] ? (mt$1(() => this[Jt](s)), !0) : this[Jt](s);
				if (t === "end") return this[We]();
				if (t === "close") {
					if (this[Rt$1] = !0, !this[K$2] && !this[x$1]) return !1;
					let r = super.emit("close");
					return this.removeAllListeners("close"), r;
				} else if (t === "error") {
					this[ut$1] = s, super.emit(Xt, s);
					let r = !this[pt$1] || this.listeners("error").length ? super.emit("error", s) : !1;
					return this[H$2](), r;
				} else if (t === "resume") {
					let r = super.emit("resume");
					return this[H$2](), r;
				} else if (t === "finish" || t === "prefinish") {
					let r = super.emit(t);
					return this.removeAllListeners(t), r;
				}
				let i = super.emit(t, ...e);
				return this[H$2](), i;
			}
			[Jt](t) {
				for (let s of this[F$1]) s.dest.write(t) === !1 && this.pause();
				let e = this[M$2] ? !1 : super.emit("data", t);
				return this[H$2](), e;
			}
			[We]() {
				return this[K$2] ? !1 : (this[K$2] = !0, this.readable = !1, this[B$1] ? (mt$1(() => this[Zt]()), !0) : this[Zt]());
			}
			[Zt]() {
				if (this[et$1]) {
					let e = this[et$1].end();
					if (e) {
						for (let s of this[F$1]) s.dest.write(e);
						this[M$2] || super.emit("data", e);
					}
				}
				for (let e of this[F$1]) e.end();
				let t = super.emit("end");
				return this.removeAllListeners("end"), t;
			}
			async collect() {
				let t = Object.assign([], { dataLength: 0 });
				this[k$2] || (t.dataLength = 0);
				let e = this.promise();
				return this.on("data", (s) => {
					t.push(s), this[k$2] || (t.dataLength += s.length);
				}), await e, t;
			}
			async concat() {
				if (this[k$2]) throw new Error("cannot concat in objectMode");
				let t = await this.collect();
				return this[P$2] ? t.join("") : Buffer.concat(t, t.dataLength);
			}
			async promise() {
				return new Promise((t, e) => {
					this.on(x$1, () => e(/* @__PURE__ */ new Error("stream destroyed"))), this.on("error", (s) => e(s)), this.on("end", () => t());
				});
			}
			[Symbol.asyncIterator]() {
				this[M$2] = !1;
				let t = !1, e = async () => (this.pause(), t = !0, {
					value: void 0,
					done: !0
				});
				return {
					next: () => {
						if (t) return e();
						let i = this.read();
						if (i !== null) return Promise.resolve({
							done: !1,
							value: i
						});
						if (this[G$2]) return e();
						let r, o, h = (c) => {
							this.off("data", a), this.off("end", l), this.off(x$1, u), e(), o(c);
						}, a = (c) => {
							this.off("error", h), this.off("end", l), this.off(x$1, u), this.pause(), r({
								value: c,
								done: !!this[G$2]
							});
						}, l = () => {
							this.off("error", h), this.off("data", a), this.off(x$1, u), e(), r({
								done: !0,
								value: void 0
							});
						}, u = () => h(/* @__PURE__ */ new Error("stream destroyed"));
						return new Promise((c, d) => {
							o = d, r = c, this.once(x$1, u), this.once("error", h), this.once("end", l), this.once("data", a);
						});
					},
					throw: e,
					return: e,
					[Symbol.asyncIterator]() {
						return this;
					},
					[Symbol.asyncDispose]: async () => {}
				};
			}
			[Symbol.iterator]() {
				this[M$2] = !1;
				let t = !1, e = () => (this.pause(), this.off(Xt, e), this.off(x$1, e), this.off("end", e), t = !0, {
					done: !0,
					value: void 0
				}), s = () => {
					if (t) return e();
					let i = this.read();
					return i === null ? e() : {
						done: !1,
						value: i
					};
				};
				return this.once("end", e), this.once(Xt, e), this.once(x$1, e), {
					next: s,
					throw: e,
					return: e,
					[Symbol.iterator]() {
						return this;
					},
					[Symbol.dispose]: () => {}
				};
			}
			destroy(t) {
				if (this[x$1]) return t ? this.emit("error", t) : this.emit(x$1), this;
				this[x$1] = !0, this[M$2] = !0, this[C$1].length = 0, this[T$2] = 0;
				let e = this;
				return typeof e.close == "function" && !this[Rt$1] && e.close(), t ? this.emit("error", t) : this.emit(x$1), this;
			}
			static get isStream() {
				return oi;
			}
		};
		vi = import___vite_browser_external$64.realpathSync.native;
		wt$1 = {
			lstatSync: import___vite_browser_external$64.lstatSync,
			readdir: import___vite_browser_external$64.readdir,
			readdirSync: import___vite_browser_external$64.readdirSync,
			readlinkSync: import___vite_browser_external$64.readlinkSync,
			realpathSync: vi,
			promises: {
				lstat: import___vite_browser_external$66.lstat,
				readdir: import___vite_browser_external$66.readdir,
				readlink: import___vite_browser_external$66.readlink,
				realpath: import___vite_browser_external$66.realpath
			}
		};
		Ue = (n) => !n || n === wt$1 || n === import___vite_browser_external$65 ? wt$1 : {
			...wt$1,
			...n,
			promises: {
				...wt$1.promises,
				...n.promises || {}
			}
		};
		$e = /^\\\\\?\\([a-z]:)\\?$/i;
		Ri = (n) => n.replace(/\//g, "\\").replace($e, "$1\\");
		Oi = /[\\\/]/;
		L$2 = 0;
		Ge = 1;
		He = 2;
		U$1 = 4;
		qe = 6;
		Ke = 8;
		X$1 = 10;
		Ve = 12;
		_$2 = 15;
		gt$1 = ~_$2;
		se = 16;
		je = 32;
		yt$1 = 64;
		j$2 = 128;
		Nt$1 = 256;
		Lt$1 = 512;
		Ie = yt$1 | j$2 | Lt$1;
		Fi = 1023;
		ie = (n) => n.isFile() ? Ke : n.isDirectory() ? U$1 : n.isSymbolicLink() ? X$1 : n.isCharacterDevice() ? He : n.isBlockDevice() ? qe : n.isSocket() ? Ve : n.isFIFO() ? Ge : L$2;
		ze = new ft$1({ max: 4096 });
		bt$1 = (n) => {
			let t = ze.get(n);
			if (t) return t;
			let e = n.normalize("NFKD");
			return ze.set(n, e), e;
		};
		Be = new ft$1({ max: 4096 });
		_t$1 = (n) => {
			let t = Be.get(n);
			if (t) return t;
			let e = bt$1(n.toLowerCase());
			return Be.set(n, e), e;
		};
		Wt$1 = class extends ft$1 {
			constructor() {
				super({ max: 256 });
			}
		};
		ne = class extends ft$1 {
			constructor(t = 16384) {
				super({
					maxSize: t,
					sizeCalculation: (e) => e.length + 1
				});
			}
		};
		Ye = Symbol("PathScurry setAsCwd");
		R$2 = class {
			name;
			root;
			roots;
			parent;
			nocase;
			isCWD = !1;
			#t;
			#s;
			get dev() {
				return this.#s;
			}
			#n;
			get mode() {
				return this.#n;
			}
			#r;
			get nlink() {
				return this.#r;
			}
			#o;
			get uid() {
				return this.#o;
			}
			#S;
			get gid() {
				return this.#S;
			}
			#w;
			get rdev() {
				return this.#w;
			}
			#c;
			get blksize() {
				return this.#c;
			}
			#h;
			get ino() {
				return this.#h;
			}
			#u;
			get size() {
				return this.#u;
			}
			#f;
			get blocks() {
				return this.#f;
			}
			#a;
			get atimeMs() {
				return this.#a;
			}
			#i;
			get mtimeMs() {
				return this.#i;
			}
			#d;
			get ctimeMs() {
				return this.#d;
			}
			#E;
			get birthtimeMs() {
				return this.#E;
			}
			#b;
			get atime() {
				return this.#b;
			}
			#p;
			get mtime() {
				return this.#p;
			}
			#R;
			get ctime() {
				return this.#R;
			}
			#m;
			get birthtime() {
				return this.#m;
			}
			#C;
			#T;
			#g;
			#y;
			#x;
			#A;
			#e;
			#_;
			#M;
			#k;
			get parentPath() {
				return (this.parent || this).fullpath();
			}
			get path() {
				return this.parentPath;
			}
			constructor(t, e = L$2, s, i, r, o, h) {
				this.name = t, this.#C = r ? _t$1(t) : bt$1(t), this.#e = e & Fi, this.nocase = r, this.roots = i, this.root = s || this, this.#_ = o, this.#g = h.fullpath, this.#x = h.relative, this.#A = h.relativePosix, this.parent = h.parent, this.parent ? this.#t = this.parent.#t : this.#t = Ue(h.fs);
			}
			depth() {
				return this.#T !== void 0 ? this.#T : this.parent ? this.#T = this.parent.depth() + 1 : this.#T = 0;
			}
			childrenCache() {
				return this.#_;
			}
			resolve(t) {
				if (!t) return this;
				let e = this.getRootString(t), i = t.substring(e.length).split(this.splitSep);
				return e ? this.getRoot(e).#N(i) : this.#N(i);
			}
			#N(t) {
				let e = this;
				for (let s of t) e = e.child(s);
				return e;
			}
			children() {
				let t = this.#_.get(this);
				if (t) return t;
				let e = Object.assign([], { provisional: 0 });
				return this.#_.set(this, e), this.#e &= ~se, e;
			}
			child(t, e) {
				if (t === "" || t === ".") return this;
				if (t === "..") return this.parent || this;
				let s = this.children(), i = this.nocase ? _t$1(t) : bt$1(t);
				for (let a of s) if (a.#C === i) return a;
				let r = this.parent ? this.sep : "", o = this.#g ? this.#g + r + t : void 0, h = this.newChild(t, L$2, {
					...e,
					parent: this,
					fullpath: o
				});
				return this.canReaddir() || (h.#e |= j$2), s.push(h), h;
			}
			relative() {
				if (this.isCWD) return "";
				if (this.#x !== void 0) return this.#x;
				let t = this.name, e = this.parent;
				if (!e) return this.#x = this.name;
				let s = e.relative();
				return s + (!s || !e.parent ? "" : this.sep) + t;
			}
			relativePosix() {
				if (this.sep === "/") return this.relative();
				if (this.isCWD) return "";
				if (this.#A !== void 0) return this.#A;
				let t = this.name, e = this.parent;
				if (!e) return this.#A = this.fullpathPosix();
				let s = e.relativePosix();
				return s + (!s || !e.parent ? "" : "/") + t;
			}
			fullpath() {
				if (this.#g !== void 0) return this.#g;
				let t = this.name, e = this.parent;
				if (!e) return this.#g = this.name;
				let i = e.fullpath() + (e.parent ? this.sep : "") + t;
				return this.#g = i;
			}
			fullpathPosix() {
				if (this.#y !== void 0) return this.#y;
				if (this.sep === "/") return this.#y = this.fullpath();
				if (!this.parent) {
					let i = this.fullpath().replace(/\\/g, "/");
					return /^[a-z]:\//i.test(i) ? this.#y = `//?/${i}` : this.#y = i;
				}
				let t = this.parent, e = t.fullpathPosix(), s = e + (!e || !t.parent ? "" : "/") + this.name;
				return this.#y = s;
			}
			isUnknown() {
				return (this.#e & _$2) === L$2;
			}
			isType(t) {
				return this[`is${t}`]();
			}
			getType() {
				return this.isUnknown() ? "Unknown" : this.isDirectory() ? "Directory" : this.isFile() ? "File" : this.isSymbolicLink() ? "SymbolicLink" : this.isFIFO() ? "FIFO" : this.isCharacterDevice() ? "CharacterDevice" : this.isBlockDevice() ? "BlockDevice" : this.isSocket() ? "Socket" : "Unknown";
			}
			isFile() {
				return (this.#e & _$2) === Ke;
			}
			isDirectory() {
				return (this.#e & _$2) === U$1;
			}
			isCharacterDevice() {
				return (this.#e & _$2) === He;
			}
			isBlockDevice() {
				return (this.#e & _$2) === qe;
			}
			isFIFO() {
				return (this.#e & _$2) === Ge;
			}
			isSocket() {
				return (this.#e & _$2) === Ve;
			}
			isSymbolicLink() {
				return (this.#e & X$1) === X$1;
			}
			lstatCached() {
				return this.#e & je ? this : void 0;
			}
			readlinkCached() {
				return this.#M;
			}
			realpathCached() {
				return this.#k;
			}
			readdirCached() {
				let t = this.children();
				return t.slice(0, t.provisional);
			}
			canReadlink() {
				if (this.#M) return !0;
				if (!this.parent) return !1;
				let t = this.#e & _$2;
				return !(t !== L$2 && t !== X$1 || this.#e & Nt$1 || this.#e & j$2);
			}
			calledReaddir() {
				return !!(this.#e & se);
			}
			isENOENT() {
				return !!(this.#e & j$2);
			}
			isNamed(t) {
				return this.nocase ? this.#C === _t$1(t) : this.#C === bt$1(t);
			}
			async readlink() {
				let t = this.#M;
				if (t) return t;
				if (this.canReadlink() && this.parent) try {
					let e = await this.#t.promises.readlink(this.fullpath()), s = (await this.parent.realpath())?.resolve(e);
					if (s) return this.#M = s;
				} catch (e) {
					this.#D(e.code);
					return;
				}
			}
			readlinkSync() {
				let t = this.#M;
				if (t) return t;
				if (this.canReadlink() && this.parent) try {
					let e = this.#t.readlinkSync(this.fullpath()), s = this.parent.realpathSync()?.resolve(e);
					if (s) return this.#M = s;
				} catch (e) {
					this.#D(e.code);
					return;
				}
			}
			#j(t) {
				this.#e |= se;
				for (let e = t.provisional; e < t.length; e++) {
					let s = t[e];
					s && s.#v();
				}
			}
			#v() {
				this.#e & j$2 || (this.#e = (this.#e | j$2) & gt$1, this.#G());
			}
			#G() {
				let t = this.children();
				t.provisional = 0;
				for (let e of t) e.#v();
			}
			#P() {
				this.#e |= Lt$1, this.#L();
			}
			#L() {
				if (this.#e & yt$1) return;
				let t = this.#e;
				(t & _$2) === U$1 && (t &= gt$1), this.#e = t | yt$1, this.#G();
			}
			#I(t = "") {
				t === "ENOTDIR" || t === "EPERM" ? this.#L() : t === "ENOENT" ? this.#v() : this.children().provisional = 0;
			}
			#F(t = "") {
				t === "ENOTDIR" ? this.parent.#L() : t === "ENOENT" && this.#v();
			}
			#D(t = "") {
				let e = this.#e;
				e |= Nt$1, t === "ENOENT" && (e |= j$2), (t === "EINVAL" || t === "UNKNOWN") && (e &= gt$1), this.#e = e, t === "ENOTDIR" && this.parent && this.parent.#L();
			}
			#z(t, e) {
				return this.#U(t, e) || this.#B(t, e);
			}
			#B(t, e) {
				let s = ie(t), i = this.newChild(t.name, s, { parent: this }), r = i.#e & _$2;
				return r !== U$1 && r !== X$1 && r !== L$2 && (i.#e |= yt$1), e.unshift(i), e.provisional++, i;
			}
			#U(t, e) {
				for (let s = e.provisional; s < e.length; s++) {
					let i = e[s];
					if ((this.nocase ? _t$1(t.name) : bt$1(t.name)) === i.#C) return this.#l(t, i, s, e);
				}
			}
			#l(t, e, s, i) {
				let r = e.name;
				return e.#e = e.#e & gt$1 | ie(t), r !== t.name && (e.name = t.name), s !== i.provisional && (s === i.length - 1 ? i.pop() : i.splice(s, 1), i.unshift(e)), i.provisional++, e;
			}
			async lstat() {
				if ((this.#e & j$2) === 0) try {
					return this.#$(await this.#t.promises.lstat(this.fullpath())), this;
				} catch (t) {
					this.#F(t.code);
				}
			}
			lstatSync() {
				if ((this.#e & j$2) === 0) try {
					return this.#$(this.#t.lstatSync(this.fullpath())), this;
				} catch (t) {
					this.#F(t.code);
				}
			}
			#$(t) {
				let { atime: e, atimeMs: s, birthtime: i, birthtimeMs: r, blksize: o, blocks: h, ctime: a, ctimeMs: l, dev: u, gid: c, ino: d, mode: f, mtime: m, mtimeMs: p, nlink: w, rdev: g, size: S, uid: E } = t;
				this.#b = e, this.#a = s, this.#m = i, this.#E = r, this.#c = o, this.#f = h, this.#R = a, this.#d = l, this.#s = u, this.#S = c, this.#h = d, this.#n = f, this.#p = m, this.#i = p, this.#r = w, this.#w = g, this.#u = S, this.#o = E;
				let y = ie(t);
				this.#e = this.#e & gt$1 | y | je, y !== L$2 && y !== U$1 && y !== X$1 && (this.#e |= yt$1);
			}
			#W = [];
			#O = !1;
			#H(t) {
				this.#O = !1;
				let e = this.#W.slice();
				this.#W.length = 0, e.forEach((s) => s(null, t));
			}
			readdirCB(t, e = !1) {
				if (!this.canReaddir()) {
					e ? t(null, []) : queueMicrotask(() => t(null, []));
					return;
				}
				let s = this.children();
				if (this.calledReaddir()) {
					let r = s.slice(0, s.provisional);
					e ? t(null, r) : queueMicrotask(() => t(null, r));
					return;
				}
				if (this.#W.push(t), this.#O) return;
				this.#O = !0;
				let i = this.fullpath();
				this.#t.readdir(i, { withFileTypes: !0 }, (r, o) => {
					if (r) this.#I(r.code), s.provisional = 0;
					else {
						for (let h of o) this.#z(h, s);
						this.#j(s);
					}
					this.#H(s.slice(0, s.provisional));
				});
			}
			#q;
			async readdir() {
				if (!this.canReaddir()) return [];
				let t = this.children();
				if (this.calledReaddir()) return t.slice(0, t.provisional);
				let e = this.fullpath();
				if (this.#q) await this.#q;
				else {
					let s = () => {};
					this.#q = new Promise((i) => s = i);
					try {
						for (let i of await this.#t.promises.readdir(e, { withFileTypes: !0 })) this.#z(i, t);
						this.#j(t);
					} catch (i) {
						this.#I(i.code), t.provisional = 0;
					}
					this.#q = void 0, s();
				}
				return t.slice(0, t.provisional);
			}
			readdirSync() {
				if (!this.canReaddir()) return [];
				let t = this.children();
				if (this.calledReaddir()) return t.slice(0, t.provisional);
				let e = this.fullpath();
				try {
					for (let s of this.#t.readdirSync(e, { withFileTypes: !0 })) this.#z(s, t);
					this.#j(t);
				} catch (s) {
					this.#I(s.code), t.provisional = 0;
				}
				return t.slice(0, t.provisional);
			}
			canReaddir() {
				if (this.#e & Ie) return !1;
				let t = _$2 & this.#e;
				return t === L$2 || t === U$1 || t === X$1;
			}
			shouldWalk(t, e) {
				return (this.#e & U$1) === U$1 && !(this.#e & Ie) && !t.has(this) && (!e || e(this));
			}
			async realpath() {
				if (this.#k) return this.#k;
				if (!((Lt$1 | Nt$1 | j$2) & this.#e)) try {
					let t = await this.#t.promises.realpath(this.fullpath());
					return this.#k = this.resolve(t);
				} catch {
					this.#P();
				}
			}
			realpathSync() {
				if (this.#k) return this.#k;
				if (!((Lt$1 | Nt$1 | j$2) & this.#e)) try {
					let t = this.#t.realpathSync(this.fullpath());
					return this.#k = this.resolve(t);
				} catch {
					this.#P();
				}
			}
			[Ye](t) {
				if (t === this) return;
				t.isCWD = !1, this.isCWD = !0;
				let e = /* @__PURE__ */ new Set([]), s = [], i = this;
				for (; i && i.parent;) e.add(i), i.#x = s.join(this.sep), i.#A = s.join("/"), i = i.parent, s.push("..");
				for (i = t; i && i.parent && !e.has(i);) i.#x = void 0, i.#A = void 0, i = i.parent;
			}
		};
		Pt$1 = class n extends R$2 {
			sep = "\\";
			splitSep = Oi;
			constructor(t, e = L$2, s, i, r, o, h) {
				super(t, e, s, i, r, o, h);
			}
			newChild(t, e = L$2, s = {}) {
				return new n(t, e, this.root, this.roots, this.nocase, this.childrenCache(), s);
			}
			getRootString(t) {
				return import___vite_browser_external$63.win32.parse(t).root;
			}
			getRoot(t) {
				if (t = Ri(t.toUpperCase()), t === this.root.name) return this.root;
				for (let [e, s] of Object.entries(this.roots)) if (this.sameRoot(t, e)) return this.roots[t] = s;
				return this.roots[t] = new it$1(t, this).root;
			}
			sameRoot(t, e = this.root.name) {
				return t = t.toUpperCase().replace(/\//g, "\\").replace($e, "$1\\"), t === e;
			}
		};
		jt$1 = class n extends R$2 {
			splitSep = "/";
			sep = "/";
			constructor(t, e = L$2, s, i, r, o, h) {
				super(t, e, s, i, r, o, h);
			}
			getRootString(t) {
				return t.startsWith("/") ? "/" : "";
			}
			getRoot(t) {
				return this.root;
			}
			newChild(t, e = L$2, s = {}) {
				return new n(t, e, this.root, this.roots, this.nocase, this.childrenCache(), s);
			}
		};
		It$1 = class {
			root;
			rootPath;
			roots;
			cwd;
			#t;
			#s;
			#n;
			nocase;
			#r;
			constructor(t = process.cwd(), e, s, { nocase: i, childrenCacheSize: r = 16384, fs: o = wt$1 } = {}) {
				this.#r = Ue(o), (t instanceof URL || t.startsWith("file://")) && (t = (0, import___vite_browser_external$62.fileURLToPath)(t));
				let h = e.resolve(t);
				this.roots = Object.create(null), this.rootPath = this.parseRootPath(h), this.#t = new Wt$1(), this.#s = new Wt$1(), this.#n = new ne(r);
				let a = h.substring(this.rootPath.length).split(s);
				if (a.length === 1 && !a[0] && a.pop(), i === void 0) throw new TypeError("must provide nocase setting to PathScurryBase ctor");
				this.nocase = i, this.root = this.newRoot(this.#r), this.roots[this.rootPath] = this.root;
				let l = this.root, u = a.length - 1, c = e.sep, d = this.rootPath, f = !1;
				for (let m of a) {
					let p = u--;
					l = l.child(m, {
						relative: new Array(p).fill("..").join(c),
						relativePosix: new Array(p).fill("..").join("/"),
						fullpath: d += (f ? "" : c) + m
					}), f = !0;
				}
				this.cwd = l;
			}
			depth(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.depth();
			}
			childrenCache() {
				return this.#n;
			}
			resolve(...t) {
				let e = "";
				for (let r = t.length - 1; r >= 0; r--) {
					let o = t[r];
					if (!(!o || o === ".") && (e = e ? `${o}/${e}` : o, this.isAbsolute(o))) break;
				}
				let s = this.#t.get(e);
				if (s !== void 0) return s;
				let i = this.cwd.resolve(e).fullpath();
				return this.#t.set(e, i), i;
			}
			resolvePosix(...t) {
				let e = "";
				for (let r = t.length - 1; r >= 0; r--) {
					let o = t[r];
					if (!(!o || o === ".") && (e = e ? `${o}/${e}` : o, this.isAbsolute(o))) break;
				}
				let s = this.#s.get(e);
				if (s !== void 0) return s;
				let i = this.cwd.resolve(e).fullpathPosix();
				return this.#s.set(e, i), i;
			}
			relative(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.relative();
			}
			relativePosix(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.relativePosix();
			}
			basename(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.name;
			}
			dirname(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), (t.parent || t).fullpath();
			}
			async readdir(t = this.cwd, e = { withFileTypes: !0 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s } = e;
				if (t.canReaddir()) {
					let i = await t.readdir();
					return s ? i : i.map((r) => r.name);
				} else return [];
			}
			readdirSync(t = this.cwd, e = { withFileTypes: !0 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0 } = e;
				return t.canReaddir() ? s ? t.readdirSync() : t.readdirSync().map((i) => i.name) : [];
			}
			async lstat(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.lstat();
			}
			lstatSync(t = this.cwd) {
				return typeof t == "string" && (t = this.cwd.resolve(t)), t.lstatSync();
			}
			async readlink(t = this.cwd, { withFileTypes: e } = { withFileTypes: !1 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t.withFileTypes, t = this.cwd);
				let s = await t.readlink();
				return e ? s : s?.fullpath();
			}
			readlinkSync(t = this.cwd, { withFileTypes: e } = { withFileTypes: !1 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t.withFileTypes, t = this.cwd);
				let s = t.readlinkSync();
				return e ? s : s?.fullpath();
			}
			async realpath(t = this.cwd, { withFileTypes: e } = { withFileTypes: !1 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t.withFileTypes, t = this.cwd);
				let s = await t.realpath();
				return e ? s : s?.fullpath();
			}
			realpathSync(t = this.cwd, { withFileTypes: e } = { withFileTypes: !1 }) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t.withFileTypes, t = this.cwd);
				let s = t.realpathSync();
				return e ? s : s?.fullpath();
			}
			async walk(t = this.cwd, e = {}) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0, follow: i = !1, filter: r, walkFilter: o } = e, h = [];
				(!r || r(t)) && h.push(s ? t : t.fullpath());
				let a = /* @__PURE__ */ new Set(), l = (c, d) => {
					a.add(c), c.readdirCB((f, m) => {
						if (f) return d(f);
						let p = m.length;
						if (!p) return d();
						let w = () => {
							--p === 0 && d();
						};
						for (let g of m) (!r || r(g)) && h.push(s ? g : g.fullpath()), i && g.isSymbolicLink() ? g.realpath().then((S) => S?.isUnknown() ? S.lstat() : S).then((S) => S?.shouldWalk(a, o) ? l(S, w) : w()) : g.shouldWalk(a, o) ? l(g, w) : w();
					}, !0);
				}, u = t;
				return new Promise((c, d) => {
					l(u, (f) => {
						if (f) return d(f);
						c(h);
					});
				});
			}
			walkSync(t = this.cwd, e = {}) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0, follow: i = !1, filter: r, walkFilter: o } = e, h = [];
				(!r || r(t)) && h.push(s ? t : t.fullpath());
				let a = /* @__PURE__ */ new Set([t]);
				for (let l of a) {
					let u = l.readdirSync();
					for (let c of u) {
						(!r || r(c)) && h.push(s ? c : c.fullpath());
						let d = c;
						if (c.isSymbolicLink()) {
							if (!(i && (d = c.realpathSync()))) continue;
							d.isUnknown() && d.lstatSync();
						}
						d.shouldWalk(a, o) && a.add(d);
					}
				}
				return h;
			}
			[Symbol.asyncIterator]() {
				return this.iterate();
			}
			iterate(t = this.cwd, e = {}) {
				return typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd), this.stream(t, e)[Symbol.asyncIterator]();
			}
			[Symbol.iterator]() {
				return this.iterateSync();
			}
			*iterateSync(t = this.cwd, e = {}) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0, follow: i = !1, filter: r, walkFilter: o } = e;
				(!r || r(t)) && (yield s ? t : t.fullpath());
				let h = /* @__PURE__ */ new Set([t]);
				for (let a of h) {
					let l = a.readdirSync();
					for (let u of l) {
						(!r || r(u)) && (yield s ? u : u.fullpath());
						let c = u;
						if (u.isSymbolicLink()) {
							if (!(i && (c = u.realpathSync()))) continue;
							c.isUnknown() && c.lstatSync();
						}
						c.shouldWalk(h, o) && h.add(c);
					}
				}
			}
			stream(t = this.cwd, e = {}) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0, follow: i = !1, filter: r, walkFilter: o } = e, h = new V$2({ objectMode: !0 });
				(!r || r(t)) && h.write(s ? t : t.fullpath());
				let a = /* @__PURE__ */ new Set(), l = [t], u = 0, c = () => {
					let d = !1;
					for (; !d;) {
						let f = l.shift();
						if (!f) {
							u === 0 && h.end();
							return;
						}
						u++, a.add(f);
						let m = (w, g, S = !1) => {
							if (w) return h.emit("error", w);
							if (i && !S) {
								let E = [];
								for (let y of g) y.isSymbolicLink() && E.push(y.realpath().then((b) => b?.isUnknown() ? b.lstat() : b));
								if (E.length) {
									Promise.all(E).then(() => m(null, g, !0));
									return;
								}
							}
							for (let E of g) E && (!r || r(E)) && (h.write(s ? E : E.fullpath()) || (d = !0));
							u--;
							for (let E of g) {
								let y = E.realpathCached() || E;
								y.shouldWalk(a, o) && l.push(y);
							}
							d && !h.flowing ? h.once("drain", c) : p || c();
						}, p = !0;
						f.readdirCB(m, !0), p = !1;
					}
				};
				return c(), h;
			}
			streamSync(t = this.cwd, e = {}) {
				typeof t == "string" ? t = this.cwd.resolve(t) : t instanceof R$2 || (e = t, t = this.cwd);
				let { withFileTypes: s = !0, follow: i = !1, filter: r, walkFilter: o } = e, h = new V$2({ objectMode: !0 }), a = /* @__PURE__ */ new Set();
				(!r || r(t)) && h.write(s ? t : t.fullpath());
				let l = [t], u = 0, c = () => {
					let d = !1;
					for (; !d;) {
						let f = l.shift();
						if (!f) {
							u === 0 && h.end();
							return;
						}
						u++, a.add(f);
						let m = f.readdirSync();
						for (let p of m) (!r || r(p)) && (h.write(s ? p : p.fullpath()) || (d = !0));
						u--;
						for (let p of m) {
							let w = p;
							if (p.isSymbolicLink()) {
								if (!(i && (w = p.realpathSync()))) continue;
								w.isUnknown() && w.lstatSync();
							}
							w.shouldWalk(a, o) && l.push(w);
						}
					}
					d && !h.flowing && h.once("drain", c);
				};
				return c(), h;
			}
			chdir(t = this.cwd) {
				let e = this.cwd;
				this.cwd = typeof t == "string" ? this.cwd.resolve(t) : t, this.cwd[Ye](e);
			}
		};
		it$1 = class extends It$1 {
			sep = "\\";
			constructor(t = process.cwd(), e = {}) {
				let { nocase: s = !0 } = e;
				super(t, import___vite_browser_external$63.win32, "\\", {
					...e,
					nocase: s
				}), this.nocase = s;
				for (let i = this.cwd; i; i = i.parent) i.nocase = this.nocase;
			}
			parseRootPath(t) {
				return import___vite_browser_external$63.win32.parse(t).root.toUpperCase();
			}
			newRoot(t) {
				return new Pt$1(this.rootPath, U$1, void 0, this.roots, this.nocase, this.childrenCache(), { fs: t });
			}
			isAbsolute(t) {
				return t.startsWith("/") || t.startsWith("\\") || /^[a-z]:(\/|\\)/i.test(t);
			}
		};
		rt$1 = class extends It$1 {
			sep = "/";
			constructor(t = process.cwd(), e = {}) {
				let { nocase: s = !1 } = e;
				super(t, import___vite_browser_external$63.posix, "/", {
					...e,
					nocase: s
				}), this.nocase = s;
			}
			parseRootPath(t) {
				return "/";
			}
			newRoot(t) {
				return new jt$1(this.rootPath, U$1, void 0, this.roots, this.nocase, this.childrenCache(), { fs: t });
			}
			isAbsolute(t) {
				return t.startsWith("/");
			}
		};
		St$1 = class extends rt$1 {
			constructor(t = process.cwd(), e = {}) {
				let { nocase: s = !0 } = e;
				super(t, {
					...e,
					nocase: s
				});
			}
		};
		process.platform;
		Xe = process.platform === "win32" ? it$1 : process.platform === "darwin" ? St$1 : rt$1;
		Di = (n) => n.length >= 1;
		Mi = (n) => n.length >= 1;
		Ni = Symbol.for("nodejs.util.inspect.custom");
		nt$1 = class n {
			#t;
			#s;
			#n;
			length;
			#r;
			#o;
			#S;
			#w;
			#c;
			#h;
			#u = !0;
			constructor(t, e, s, i) {
				if (!Di(t)) throw new TypeError("empty pattern list");
				if (!Mi(e)) throw new TypeError("empty glob list");
				if (e.length !== t.length) throw new TypeError("mismatched pattern list and glob list lengths");
				if (this.length = t.length, s < 0 || s >= this.length) throw new TypeError("index out of range");
				if (this.#t = t, this.#s = e, this.#n = s, this.#r = i, this.#n === 0) {
					if (this.isUNC()) {
						let [r, o, h, a, ...l] = this.#t, [u, c, d, f, ...m] = this.#s;
						l[0] === "" && (l.shift(), m.shift());
						let p = [
							r,
							o,
							h,
							a,
							""
						].join("/"), w = [
							u,
							c,
							d,
							f,
							""
						].join("/");
						this.#t = [p, ...l], this.#s = [w, ...m], this.length = this.#t.length;
					} else if (this.isDrive() || this.isAbsolute()) {
						let [r, ...o] = this.#t, [h, ...a] = this.#s;
						o[0] === "" && (o.shift(), a.shift());
						let l = r + "/", u = h + "/";
						this.#t = [l, ...o], this.#s = [u, ...a], this.length = this.#t.length;
					}
				}
			}
			[Ni]() {
				return "Pattern <" + this.#s.slice(this.#n).join("/") + ">";
			}
			pattern() {
				return this.#t[this.#n];
			}
			isString() {
				return typeof this.#t[this.#n] == "string";
			}
			isGlobstar() {
				return this.#t[this.#n] === A$2;
			}
			isRegExp() {
				return this.#t[this.#n] instanceof RegExp;
			}
			globString() {
				return this.#S = this.#S || (this.#n === 0 ? this.isAbsolute() ? this.#s[0] + this.#s.slice(1).join("/") : this.#s.join("/") : this.#s.slice(this.#n).join("/"));
			}
			hasMore() {
				return this.length > this.#n + 1;
			}
			rest() {
				return this.#o !== void 0 ? this.#o : this.hasMore() ? (this.#o = new n(this.#t, this.#s, this.#n + 1, this.#r), this.#o.#h = this.#h, this.#o.#c = this.#c, this.#o.#w = this.#w, this.#o) : this.#o = null;
			}
			isUNC() {
				let t = this.#t;
				return this.#c !== void 0 ? this.#c : this.#c = this.#r === "win32" && this.#n === 0 && t[0] === "" && t[1] === "" && typeof t[2] == "string" && !!t[2] && typeof t[3] == "string" && !!t[3];
			}
			isDrive() {
				let t = this.#t;
				return this.#w !== void 0 ? this.#w : this.#w = this.#r === "win32" && this.#n === 0 && this.length > 1 && typeof t[0] == "string" && /^[a-z]:$/i.test(t[0]);
			}
			isAbsolute() {
				let t = this.#t;
				return this.#h !== void 0 ? this.#h : this.#h = t[0] === "" && t.length > 1 || this.isDrive() || this.isUNC();
			}
			root() {
				let t = this.#t[0];
				return typeof t == "string" && this.isAbsolute() && this.#n === 0 ? t : "";
			}
			checkFollowGlobstar() {
				return !(this.#n === 0 || !this.isGlobstar() || !this.#u);
			}
			markFollowGlobstar() {
				return this.#n === 0 || !this.isGlobstar() || !this.#u ? !1 : (this.#u = !1, !0);
			}
		};
		_i = typeof process == "object" && process && typeof process.platform == "string" ? process.platform : "linux";
		ot$1 = class {
			relative;
			relativeChildren;
			absolute;
			absoluteChildren;
			platform;
			mmopts;
			constructor(t, { nobrace: e, nocase: s, noext: i, noglobstar: r, platform: o = _i }) {
				this.relative = [], this.absolute = [], this.relativeChildren = [], this.absoluteChildren = [], this.platform = o, this.mmopts = {
					dot: !0,
					nobrace: e,
					nocase: s,
					noext: i,
					noglobstar: r,
					optimizationLevel: 2,
					platform: o,
					nocomment: !0,
					nonegate: !0
				};
				for (let h of t) this.add(h);
			}
			add(t) {
				let e = new D$1(t, this.mmopts);
				for (let s = 0; s < e.set.length; s++) {
					let i = e.set[s], r = e.globParts[s];
					if (!i || !r) throw new Error("invalid pattern object");
					for (; i[0] === "." && r[0] === ".";) i.shift(), r.shift();
					let o = new nt$1(i, r, 0, this.platform), h = new D$1(o.globString(), this.mmopts), a = r[r.length - 1] === "**", l = o.isAbsolute();
					l ? this.absolute.push(h) : this.relative.push(h), a && (l ? this.absoluteChildren.push(h) : this.relativeChildren.push(h));
				}
			}
			ignored(t) {
				let e = t.fullpath(), s = `${e}/`, i = t.relative() || ".", r = `${i}/`;
				for (let o of this.relative) if (o.match(i) || o.match(r)) return !0;
				for (let o of this.absolute) if (o.match(e) || o.match(s)) return !0;
				return !1;
			}
			childrenIgnored(t) {
				let e = t.fullpath() + "/", s = (t.relative() || ".") + "/";
				for (let i of this.relativeChildren) if (i.match(s)) return !0;
				for (let i of this.absoluteChildren) if (i.match(e)) return !0;
				return !1;
			}
		};
		oe = class n {
			store;
			constructor(t = /* @__PURE__ */ new Map()) {
				this.store = t;
			}
			copy() {
				return new n(new Map(this.store));
			}
			hasWalked(t, e) {
				return this.store.get(t.fullpath())?.has(e.globString());
			}
			storeWalked(t, e) {
				let s = t.fullpath(), i = this.store.get(s);
				i ? i.add(e.globString()) : this.store.set(s, /* @__PURE__ */ new Set([e.globString()]));
			}
		};
		he = class {
			store = /* @__PURE__ */ new Map();
			add(t, e, s) {
				let i = (e ? 2 : 0) | (s ? 1 : 0), r = this.store.get(t);
				this.store.set(t, r === void 0 ? i : i & r);
			}
			entries() {
				return [...this.store.entries()].map(([t, e]) => [
					t,
					!!(e & 2),
					!!(e & 1)
				]);
			}
		};
		ae = class {
			store = /* @__PURE__ */ new Map();
			add(t, e) {
				if (!t.canReaddir()) return;
				let s = this.store.get(t);
				s ? s.find((i) => i.globString() === e.globString()) || s.push(e) : this.store.set(t, [e]);
			}
			get(t) {
				let e = this.store.get(t);
				if (!e) throw new Error("attempting to walk unknown path");
				return e;
			}
			entries() {
				return this.keys().map((t) => [t, this.store.get(t)]);
			}
			keys() {
				return [...this.store.keys()].filter((t) => t.canReaddir());
			}
		};
		Et$1 = class n {
			hasWalkedCache;
			matches = new he();
			subwalks = new ae();
			patterns;
			follow;
			dot;
			opts;
			constructor(t, e) {
				this.opts = t, this.follow = !!t.follow, this.dot = !!t.dot, this.hasWalkedCache = e ? e.copy() : new oe();
			}
			processPatterns(t, e) {
				this.patterns = e;
				let s = e.map((i) => [t, i]);
				for (let [i, r] of s) {
					this.hasWalkedCache.storeWalked(i, r);
					let o = r.root(), h = r.isAbsolute() && this.opts.absolute !== !1;
					if (o) {
						i = i.resolve(o === "/" && this.opts.root !== void 0 ? this.opts.root : o);
						let c = r.rest();
						if (c) r = c;
						else {
							this.matches.add(i, !0, !1);
							continue;
						}
					}
					if (i.isENOENT()) continue;
					let a, l, u = !1;
					for (; typeof (a = r.pattern()) == "string" && (l = r.rest());) i = i.resolve(a), r = l, u = !0;
					if (a = r.pattern(), l = r.rest(), u) {
						if (this.hasWalkedCache.hasWalked(i, r)) continue;
						this.hasWalkedCache.storeWalked(i, r);
					}
					if (typeof a == "string") {
						let c = a === ".." || a === "" || a === ".";
						this.matches.add(i.resolve(a), h, c);
						continue;
					} else if (a === A$2) {
						(!i.isSymbolicLink() || this.follow || r.checkFollowGlobstar()) && this.subwalks.add(i, r);
						let c = l?.pattern(), d = l?.rest();
						if (!l || (c === "" || c === ".") && !d) this.matches.add(i, h, c === "" || c === ".");
						else if (c === "..") {
							let f = i.parent || i;
							d ? this.hasWalkedCache.hasWalked(f, d) || this.subwalks.add(f, d) : this.matches.add(f, h, !0);
						}
					} else a instanceof RegExp && this.subwalks.add(i, r);
				}
				return this;
			}
			subwalkTargets() {
				return this.subwalks.keys();
			}
			child() {
				return new n(this.opts, this.hasWalkedCache);
			}
			filterEntries(t, e) {
				let s = this.subwalks.get(t), i = this.child();
				for (let r of e) for (let o of s) {
					let h = o.isAbsolute(), a = o.pattern(), l = o.rest();
					a === A$2 ? i.testGlobstar(r, o, l, h) : a instanceof RegExp ? i.testRegExp(r, a, l, h) : i.testString(r, a, l, h);
				}
				return i;
			}
			testGlobstar(t, e, s, i) {
				if ((this.dot || !t.name.startsWith(".")) && (e.hasMore() || this.matches.add(t, i, !1), t.canReaddir() && (this.follow || !t.isSymbolicLink() ? this.subwalks.add(t, e) : t.isSymbolicLink() && (s && e.checkFollowGlobstar() ? this.subwalks.add(t, s) : e.markFollowGlobstar() && this.subwalks.add(t, e)))), s) {
					let r = s.pattern();
					if (typeof r == "string" && r !== ".." && r !== "" && r !== ".") this.testString(t, r, s.rest(), i);
					else if (r === "..") {
						let o = t.parent || t;
						this.subwalks.add(o, s);
					} else r instanceof RegExp && this.testRegExp(t, r, s.rest(), i);
				}
			}
			testRegExp(t, e, s, i) {
				e.test(t.name) && (s ? this.subwalks.add(t, s) : this.matches.add(t, i, !1));
			}
			testString(t, e, s, i) {
				t.isNamed(e) && (s ? this.subwalks.add(t, s) : this.matches.add(t, i, !1));
			}
		};
		Li = (n, t) => typeof n == "string" ? new ot$1([n], t) : Array.isArray(n) ? new ot$1(n, t) : n;
		zt = class {
			path;
			patterns;
			opts;
			seen = /* @__PURE__ */ new Set();
			paused = !1;
			aborted = !1;
			#t = [];
			#s;
			#n;
			signal;
			maxDepth;
			includeChildMatches;
			constructor(t, e, s) {
				if (this.patterns = t, this.path = e, this.opts = s, this.#n = !s.posix && s.platform === "win32" ? "\\" : "/", this.includeChildMatches = s.includeChildMatches !== !1, (s.ignore || !this.includeChildMatches) && (this.#s = Li(s.ignore ?? [], s), !this.includeChildMatches && typeof this.#s.add != "function")) throw new Error("cannot ignore child matches, ignore lacks add() method.");
				this.maxDepth = s.maxDepth || 1 / 0, s.signal && (this.signal = s.signal, this.signal.addEventListener("abort", () => {
					this.#t.length = 0;
				}));
			}
			#r(t) {
				return this.seen.has(t) || !!this.#s?.ignored?.(t);
			}
			#o(t) {
				return !!this.#s?.childrenIgnored?.(t);
			}
			pause() {
				this.paused = !0;
			}
			resume() {
				if (this.signal?.aborted) return;
				this.paused = !1;
				let t;
				for (; !this.paused && (t = this.#t.shift());) t();
			}
			onResume(t) {
				this.signal?.aborted || (this.paused ? this.#t.push(t) : t());
			}
			async matchCheck(t, e) {
				if (e && this.opts.nodir) return;
				let s;
				if (this.opts.realpath) {
					if (s = t.realpathCached() || await t.realpath(), !s) return;
					t = s;
				}
				let r = t.isUnknown() || this.opts.stat ? await t.lstat() : t;
				if (this.opts.follow && this.opts.nodir && r?.isSymbolicLink()) {
					let o = await r.realpath();
					o && (o.isUnknown() || this.opts.stat) && await o.lstat();
				}
				return this.matchCheckTest(r, e);
			}
			matchCheckTest(t, e) {
				return t && (this.maxDepth === 1 / 0 || t.depth() <= this.maxDepth) && (!e || t.canReaddir()) && (!this.opts.nodir || !t.isDirectory()) && (!this.opts.nodir || !this.opts.follow || !t.isSymbolicLink() || !t.realpathCached()?.isDirectory()) && !this.#r(t) ? t : void 0;
			}
			matchCheckSync(t, e) {
				if (e && this.opts.nodir) return;
				let s;
				if (this.opts.realpath) {
					if (s = t.realpathCached() || t.realpathSync(), !s) return;
					t = s;
				}
				let r = t.isUnknown() || this.opts.stat ? t.lstatSync() : t;
				if (this.opts.follow && this.opts.nodir && r?.isSymbolicLink()) {
					let o = r.realpathSync();
					o && (o?.isUnknown() || this.opts.stat) && o.lstatSync();
				}
				return this.matchCheckTest(r, e);
			}
			matchFinish(t, e) {
				if (this.#r(t)) return;
				if (!this.includeChildMatches && this.#s?.add) {
					let r = `${t.relativePosix()}/**`;
					this.#s.add(r);
				}
				let s = this.opts.absolute === void 0 ? e : this.opts.absolute;
				this.seen.add(t);
				let i = this.opts.mark && t.isDirectory() ? this.#n : "";
				if (this.opts.withFileTypes) this.matchEmit(t);
				else if (s) {
					let r = this.opts.posix ? t.fullpathPosix() : t.fullpath();
					this.matchEmit(r + i);
				} else {
					let r = this.opts.posix ? t.relativePosix() : t.relative(), o = this.opts.dotRelative && !r.startsWith(".." + this.#n) ? "." + this.#n : "";
					this.matchEmit(r ? o + r + i : "." + i);
				}
			}
			async match(t, e, s) {
				let i = await this.matchCheck(t, s);
				i && this.matchFinish(i, e);
			}
			matchSync(t, e, s) {
				let i = this.matchCheckSync(t, s);
				i && this.matchFinish(i, e);
			}
			walkCB(t, e, s) {
				this.signal?.aborted && s(), this.walkCB2(t, e, new Et$1(this.opts), s);
			}
			walkCB2(t, e, s, i) {
				if (this.#o(t)) return i();
				if (this.signal?.aborted && i(), this.paused) {
					this.onResume(() => this.walkCB2(t, e, s, i));
					return;
				}
				s.processPatterns(t, e);
				let r = 1, o = () => {
					--r === 0 && i();
				};
				for (let [h, a, l] of s.matches.entries()) this.#r(h) || (r++, this.match(h, a, l).then(() => o()));
				for (let h of s.subwalkTargets()) {
					if (this.maxDepth !== 1 / 0 && h.depth() >= this.maxDepth) continue;
					r++;
					let a = h.readdirCached();
					h.calledReaddir() ? this.walkCB3(h, a, s, o) : h.readdirCB((l, u) => this.walkCB3(h, u, s, o), !0);
				}
				o();
			}
			walkCB3(t, e, s, i) {
				s = s.filterEntries(t, e);
				let r = 1, o = () => {
					--r === 0 && i();
				};
				for (let [h, a, l] of s.matches.entries()) this.#r(h) || (r++, this.match(h, a, l).then(() => o()));
				for (let [h, a] of s.subwalks.entries()) r++, this.walkCB2(h, a, s.child(), o);
				o();
			}
			walkCBSync(t, e, s) {
				this.signal?.aborted && s(), this.walkCB2Sync(t, e, new Et$1(this.opts), s);
			}
			walkCB2Sync(t, e, s, i) {
				if (this.#o(t)) return i();
				if (this.signal?.aborted && i(), this.paused) {
					this.onResume(() => this.walkCB2Sync(t, e, s, i));
					return;
				}
				s.processPatterns(t, e);
				let r = 1, o = () => {
					--r === 0 && i();
				};
				for (let [h, a, l] of s.matches.entries()) this.#r(h) || this.matchSync(h, a, l);
				for (let h of s.subwalkTargets()) {
					if (this.maxDepth !== 1 / 0 && h.depth() >= this.maxDepth) continue;
					r++;
					let a = h.readdirSync();
					this.walkCB3Sync(h, a, s, o);
				}
				o();
			}
			walkCB3Sync(t, e, s, i) {
				s = s.filterEntries(t, e);
				let r = 1, o = () => {
					--r === 0 && i();
				};
				for (let [h, a, l] of s.matches.entries()) this.#r(h) || this.matchSync(h, a, l);
				for (let [h, a] of s.subwalks.entries()) r++, this.walkCB2Sync(h, a, s.child(), o);
				o();
			}
		};
		xt$1 = class extends zt {
			matches = /* @__PURE__ */ new Set();
			constructor(t, e, s) {
				super(t, e, s);
			}
			matchEmit(t) {
				this.matches.add(t);
			}
			async walk() {
				if (this.signal?.aborted) throw this.signal.reason;
				return this.path.isUnknown() && await this.path.lstat(), await new Promise((t, e) => {
					this.walkCB(this.path, this.patterns, () => {
						this.signal?.aborted ? e(this.signal.reason) : t(this.matches);
					});
				}), this.matches;
			}
			walkSync() {
				if (this.signal?.aborted) throw this.signal.reason;
				return this.path.isUnknown() && this.path.lstatSync(), this.walkCBSync(this.path, this.patterns, () => {
					if (this.signal?.aborted) throw this.signal.reason;
				}), this.matches;
			}
		};
		vt$1 = class extends zt {
			results;
			constructor(t, e, s) {
				super(t, e, s), this.results = new V$2({
					signal: this.signal,
					objectMode: !0
				}), this.results.on("drain", () => this.resume()), this.results.on("resume", () => this.resume());
			}
			matchEmit(t) {
				this.results.write(t), this.results.flowing || this.pause();
			}
			stream() {
				let t = this.path;
				return t.isUnknown() ? t.lstat().then(() => {
					this.walkCB(t, this.patterns, () => this.results.end());
				}) : this.walkCB(t, this.patterns, () => this.results.end()), this.results;
			}
			streamSync() {
				return this.path.isUnknown() && this.path.lstatSync(), this.walkCBSync(this.path, this.patterns, () => this.results.end()), this.results;
			}
		};
		Pi = typeof process == "object" && process && typeof process.platform == "string" ? process.platform : "linux";
		I$2 = class {
			absolute;
			cwd;
			root;
			dot;
			dotRelative;
			follow;
			ignore;
			magicalBraces;
			mark;
			matchBase;
			maxDepth;
			nobrace;
			nocase;
			nodir;
			noext;
			noglobstar;
			pattern;
			platform;
			realpath;
			scurry;
			stat;
			signal;
			windowsPathsNoEscape;
			withFileTypes;
			includeChildMatches;
			opts;
			patterns;
			constructor(t, e) {
				if (!e) throw new TypeError("glob options required");
				if (this.withFileTypes = !!e.withFileTypes, this.signal = e.signal, this.follow = !!e.follow, this.dot = !!e.dot, this.dotRelative = !!e.dotRelative, this.nodir = !!e.nodir, this.mark = !!e.mark, e.cwd ? (e.cwd instanceof URL || e.cwd.startsWith("file://")) && (e.cwd = (0, import___vite_browser_external$62.fileURLToPath)(e.cwd)) : this.cwd = "", this.cwd = e.cwd || "", this.root = e.root, this.magicalBraces = !!e.magicalBraces, this.nobrace = !!e.nobrace, this.noext = !!e.noext, this.realpath = !!e.realpath, this.absolute = e.absolute, this.includeChildMatches = e.includeChildMatches !== !1, this.noglobstar = !!e.noglobstar, this.matchBase = !!e.matchBase, this.maxDepth = typeof e.maxDepth == "number" ? e.maxDepth : 1 / 0, this.stat = !!e.stat, this.ignore = e.ignore, this.withFileTypes && this.absolute !== void 0) throw new Error("cannot set absolute and withFileTypes:true");
				if (typeof t == "string" && (t = [t]), this.windowsPathsNoEscape = !!e.windowsPathsNoEscape || e.allowWindowsEscape === !1, this.windowsPathsNoEscape && (t = t.map((a) => a.replace(/\\/g, "/"))), this.matchBase) {
					if (e.noglobstar) throw new TypeError("base matching requires globstar");
					t = t.map((a) => a.includes("/") ? a : `./**/${a}`);
				}
				if (this.pattern = t, this.platform = e.platform || Pi, this.opts = {
					...e,
					platform: this.platform
				}, e.scurry) {
					if (this.scurry = e.scurry, e.nocase !== void 0 && e.nocase !== e.scurry.nocase) throw new Error("nocase option contradicts provided scurry option");
				} else {
					let a = e.platform === "win32" ? it$1 : e.platform === "darwin" ? St$1 : e.platform ? rt$1 : Xe;
					this.scurry = new a(this.cwd, {
						nocase: e.nocase,
						fs: e.fs
					});
				}
				this.nocase = this.scurry.nocase;
				let s = this.platform === "darwin" || this.platform === "win32", i = {
					braceExpandMax: 1e4,
					...e,
					dot: this.dot,
					matchBase: this.matchBase,
					nobrace: this.nobrace,
					nocase: this.nocase,
					nocaseMagicOnly: s,
					nocomment: !0,
					noext: this.noext,
					nonegate: !0,
					optimizationLevel: 2,
					platform: this.platform,
					windowsPathsNoEscape: this.windowsPathsNoEscape,
					debug: !!this.opts.debug
				}, [o, h] = this.pattern.map((a) => new D$1(a, i)).reduce((a, l) => (a[0].push(...l.set), a[1].push(...l.globParts), a), [[], []]);
				this.patterns = o.map((a, l) => {
					let u = h[l];
					if (!u) throw new Error("invalid pattern object");
					return new nt$1(a, u, 0, this.platform);
				});
			}
			async walk() {
				return [...await new xt$1(this.patterns, this.scurry.cwd, {
					...this.opts,
					maxDepth: this.maxDepth !== 1 / 0 ? this.maxDepth + this.scurry.cwd.depth() : 1 / 0,
					platform: this.platform,
					nocase: this.nocase,
					includeChildMatches: this.includeChildMatches
				}).walk()];
			}
			walkSync() {
				return [...new xt$1(this.patterns, this.scurry.cwd, {
					...this.opts,
					maxDepth: this.maxDepth !== 1 / 0 ? this.maxDepth + this.scurry.cwd.depth() : 1 / 0,
					platform: this.platform,
					nocase: this.nocase,
					includeChildMatches: this.includeChildMatches
				}).walkSync()];
			}
			stream() {
				return new vt$1(this.patterns, this.scurry.cwd, {
					...this.opts,
					maxDepth: this.maxDepth !== 1 / 0 ? this.maxDepth + this.scurry.cwd.depth() : 1 / 0,
					platform: this.platform,
					nocase: this.nocase,
					includeChildMatches: this.includeChildMatches
				}).stream();
			}
			streamSync() {
				return new vt$1(this.patterns, this.scurry.cwd, {
					...this.opts,
					maxDepth: this.maxDepth !== 1 / 0 ? this.maxDepth + this.scurry.cwd.depth() : 1 / 0,
					platform: this.platform,
					nocase: this.nocase,
					includeChildMatches: this.includeChildMatches
				}).streamSync();
			}
			iterateSync() {
				return this.streamSync()[Symbol.iterator]();
			}
			[Symbol.iterator]() {
				return this.iterateSync();
			}
			iterate() {
				return this.stream()[Symbol.asyncIterator]();
			}
			[Symbol.asyncIterator]() {
				return this.iterate();
			}
		};
		le = (n, t = {}) => {
			Array.isArray(n) || (n = [n]);
			for (let e of n) if (new D$1(e, t).hasMagic()) return !0;
			return !1;
		};
		ji = Bt;
		Ii = Object.assign(Qe, { sync: Bt });
		zi = Ut$1;
		Bi = Object.assign(es, { sync: Ut$1 });
		Ui = Object.assign(ts, {
			stream: Bt,
			iterate: Ut$1
		});
		Ze = Object.assign(Je, {
			glob: Je,
			globSync: ts,
			sync: Ui,
			globStream: Qe,
			stream: Ii,
			globStreamSync: Bt,
			streamSync: ji,
			globIterate: es,
			iterate: Bi,
			globIterateSync: Ut$1,
			iterateSync: zi,
			Glob: I$2,
			hasMagic: le,
			escape: tt$1,
			unescape: W$2
		});
		Ze.glob = Ze;
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/opt-arg.js
var typeOrUndef, isRimrafOptions, assertRimrafOptions, optArgT, optArg, optArgSync;
function init_opt_arg() {
	return (init_opt_arg = __esmMin((() => {
		typeOrUndef = (val, t) => typeof val === "undefined" || typeof val === t;
		isRimrafOptions = (o) => !!o && typeof o === "object" && typeOrUndef(o.preserveRoot, "boolean") && typeOrUndef(o.tmp, "string") && typeOrUndef(o.maxRetries, "number") && typeOrUndef(o.retryDelay, "number") && typeOrUndef(o.backoff, "number") && typeOrUndef(o.maxBackoff, "number") && (typeOrUndef(o.glob, "boolean") || o.glob && typeof o.glob === "object") && typeOrUndef(o.filter, "function");
		assertRimrafOptions = (o) => {
			if (!isRimrafOptions(o)) throw new Error("invalid rimraf options");
		};
		optArgT = (opt) => {
			assertRimrafOptions(opt);
			const { glob, ...options } = opt;
			if (!glob) return options;
			const globOpt = glob === true ? opt.signal ? { signal: opt.signal } : {} : opt.signal ? {
				signal: opt.signal,
				...glob
			} : glob;
			return {
				...options,
				glob: {
					...globOpt,
					absolute: true,
					withFileTypes: false
				}
			};
		};
		optArg = (opt = {}) => optArgT(opt);
		optArgSync = (opt = {}) => optArgT(opt);
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/path-arg.js
var import___vite_browser_external$60, import___vite_browser_external$61, pathArg$1;
function init_path_arg() {
	return (init_path_arg = __esmMin((() => {
		import___vite_browser_external$60 = require___vite_browser_external();
		import___vite_browser_external$61 = require___vite_browser_external();
		pathArg$1 = (path, opt = {}) => {
			const type = typeof path;
			if (type !== "string") {
				const ctor = path && type === "object" && path.constructor;
				const msg = `The "path" argument must be of type string. Received ${ctor && ctor.name ? `an instance of ${ctor.name}` : type === "object" ? (0, import___vite_browser_external$61.inspect)(path) : `type ${type} ${path}`}`;
				throw Object.assign(new TypeError(msg), {
					path,
					code: "ERR_INVALID_ARG_TYPE"
				});
			}
			if (/\0/.test(path)) throw Object.assign(/* @__PURE__ */ new TypeError("path must be a string without null bytes"), {
				path,
				code: "ERR_INVALID_ARG_VALUE"
			});
			path = (0, import___vite_browser_external$60.resolve)(path);
			const { root } = (0, import___vite_browser_external$60.parse)(path);
			if (path === root && opt.preserveRoot !== false) throw Object.assign(/* @__PURE__ */ new Error("refusing to remove root directory without preserveRoot:false"), {
				path,
				code: "ERR_PRESERVE_ROOT"
			});
			if (process.platform === "win32") {
				const badWinChars = /[*|"<>?:]/;
				const { root } = (0, import___vite_browser_external$60.parse)(path);
				if (badWinChars.test(path.substring(root.length))) throw Object.assign(/* @__PURE__ */ new Error("Illegal characters in path."), {
					path,
					code: "EINVAL"
				});
			}
			return path;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/fs.js
var import___vite_browser_external$57, import___vite_browser_external$58, import___vite_browser_external$59, readdirSync, promises;
function init_fs() {
	return (init_fs = __esmMin((() => {
		import___vite_browser_external$57 = require___vite_browser_external();
		import___vite_browser_external$58 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$59 = require___vite_browser_external();
		readdirSync = (path) => (0, import___vite_browser_external$57.readdirSync)(path, { withFileTypes: true });
		promises = {
			chmod: import___vite_browser_external$58.default.chmod,
			mkdir: import___vite_browser_external$58.default.mkdir,
			readdir: (path) => import___vite_browser_external$58.default.readdir(path, { withFileTypes: true }),
			rename: import___vite_browser_external$58.default.rename,
			rm: import___vite_browser_external$58.default.rm,
			rmdir: import___vite_browser_external$58.default.rmdir,
			stat: import___vite_browser_external$58.default.stat,
			lstat: import___vite_browser_external$58.default.lstat,
			unlink: import___vite_browser_external$58.default.unlink
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/readdir-or-error.js
var readdir, readdirOrError, readdirOrErrorSync;
function init_readdir_or_error() {
	return (init_readdir_or_error = __esmMin((() => {
		init_fs();
		({readdir} = promises);
		readdirOrError = (path) => readdir(path).catch((er) => er);
		readdirOrErrorSync = (path) => {
			try {
				return readdirSync(path);
			} catch (er) {
				return er;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/error.js
var isRecord, hasString, isFsError, errorCode;
function init_error() {
	return (init_error = __esmMin((() => {
		isRecord = (o) => !!o && typeof o === "object";
		hasString = (o, key) => key in o && typeof o[key] === "string";
		isFsError = (o) => isRecord(o) && hasString(o, "code") && hasString(o, "path");
		errorCode = (er) => isRecord(er) && hasString(er, "code") ? er.code : null;
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/ignore-enoent.js
var ignoreENOENT, ignoreENOENTSync;
function init_ignore_enoent() {
	return (init_ignore_enoent = __esmMin((() => {
		init_error();
		ignoreENOENT = async (p, rethrow) => p.catch((er) => {
			if (errorCode(er) === "ENOENT") return;
			throw rethrow ?? er;
		});
		ignoreENOENTSync = (fn, rethrow) => {
			try {
				return fn();
			} catch (er) {
				if (errorCode(er) === "ENOENT") return;
				throw rethrow ?? er;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/rimraf-posix.js
var import___vite_browser_external$56, lstat$2, rmdir$2, unlink$2, rimrafPosix, rimrafPosixSync, rimrafPosixDir, rimrafPosixDirSync;
function init_rimraf_posix() {
	return (init_rimraf_posix = __esmMin((() => {
		init_fs();
		import___vite_browser_external$56 = require___vite_browser_external();
		init_readdir_or_error();
		init_ignore_enoent();
		init_error();
		({lstat: lstat$2, rmdir: rmdir$2, unlink: unlink$2} = promises);
		rimrafPosix = async (path, opt) => {
			opt?.signal?.throwIfAborted();
			return await ignoreENOENT(lstat$2(path).then((stat) => rimrafPosixDir(path, opt, stat))) ?? true;
		};
		rimrafPosixSync = (path, opt) => {
			opt?.signal?.throwIfAborted();
			return ignoreENOENTSync(() => rimrafPosixDirSync(path, opt, (0, import___vite_browser_external$59.lstatSync)(path))) ?? true;
		};
		rimrafPosixDir = async (path, opt, ent) => {
			opt?.signal?.throwIfAborted();
			const entries = ent.isDirectory() ? await readdirOrError(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !await opt.filter(path, ent)) return false;
				await ignoreENOENT(unlink$2(path));
				return true;
			}
			if (!(await Promise.all(entries.map((ent) => rimrafPosixDir((0, import___vite_browser_external$56.resolve)(path, ent.name), opt, ent)))).every((v) => v === true)) return false;
			if (opt.preserveRoot === false && path === (0, import___vite_browser_external$56.parse)(path).root) return false;
			if (opt.filter && !await opt.filter(path, ent)) return false;
			await ignoreENOENT(rmdir$2(path));
			return true;
		};
		rimrafPosixDirSync = (path, opt, ent) => {
			opt?.signal?.throwIfAborted();
			const entries = ent.isDirectory() ? readdirOrErrorSync(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !opt.filter(path, ent)) return false;
				ignoreENOENTSync(() => (0, import___vite_browser_external$59.unlinkSync)(path));
				return true;
			}
			let removedAll = true;
			for (const ent of entries) {
				const p = (0, import___vite_browser_external$56.resolve)(path, ent.name);
				removedAll = rimrafPosixDirSync(p, opt, ent) && removedAll;
			}
			if (opt.preserveRoot === false && path === (0, import___vite_browser_external$56.parse)(path).root) return false;
			if (!removedAll) return false;
			if (opt.filter && !opt.filter(path, ent)) return false;
			ignoreENOENTSync(() => (0, import___vite_browser_external$59.rmdirSync)(path));
			return true;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/fix-eperm.js
var chmod, fixEPERM, fixEPERMSync;
function init_fix_eperm() {
	return (init_fix_eperm = __esmMin((() => {
		init_error();
		init_fs();
		init_ignore_enoent();
		({chmod} = promises);
		fixEPERM = (fn) => async (path) => {
			try {
				await ignoreENOENT(fn(path));
				return;
			} catch (er) {
				if (errorCode(er) === "EPERM") {
					if (!await ignoreENOENT(chmod(path, 438).then(() => true), er)) return;
					await fn(path);
					return;
				}
				throw er;
			}
		};
		fixEPERMSync = (fn) => (path) => {
			try {
				ignoreENOENTSync(() => fn(path));
				return;
			} catch (er) {
				if (errorCode(er) === "EPERM") {
					if (!ignoreENOENTSync(() => ((0, import___vite_browser_external$59.chmodSync)(path, 438), true), er)) return;
					fn(path);
					return;
				}
				throw er;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/retry-busy.js
var import___vite_browser_external$55, codes, retryBusy, retryBusySync;
function init_retry_busy() {
	return (init_retry_busy = __esmMin((() => {
		import___vite_browser_external$55 = require___vite_browser_external();
		init_error();
		codes = /* @__PURE__ */ new Set([
			"EMFILE",
			"ENFILE",
			"EBUSY"
		]);
		retryBusy = (fn) => {
			const method = async (path, opt, backoff = 1, total = 0) => {
				const mbo = opt.maxBackoff || 200;
				const rate = opt.backoff || 1.2;
				const max = opt.maxRetries || 10;
				let retries = 0;
				while (true) try {
					return await fn(path);
				} catch (er) {
					if (isFsError(er) && er.path === path && codes.has(er.code)) {
						backoff = Math.ceil(backoff * rate);
						total = backoff + total;
						if (total < mbo) {
							await (0, import___vite_browser_external$55.setTimeout)(backoff);
							return method(path, opt, backoff, total);
						}
						if (retries < max) {
							retries++;
							continue;
						}
					}
					throw er;
				}
			};
			return method;
		};
		retryBusySync = (fn) => {
			const method = (path, opt) => {
				const max = opt.maxRetries || 10;
				let retries = 0;
				while (true) try {
					return fn(path);
				} catch (er) {
					if (isFsError(er) && er.path === path && codes.has(er.code) && retries < max) {
						retries++;
						continue;
					}
					throw er;
				}
			};
			return method;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/default-tmp.js
var import___vite_browser_external$53, import___vite_browser_external$54, stat$1, isDirSync, isDir$1, win32DefaultTmp, win32DefaultTmpSync, posixDefaultTmp, posixDefaultTmpSync, defaultTmp, defaultTmpSync;
function init_default_tmp() {
	return (init_default_tmp = __esmMin((() => {
		import___vite_browser_external$53 = require___vite_browser_external();
		import___vite_browser_external$54 = require___vite_browser_external();
		init_fs();
		({stat: stat$1} = promises);
		isDirSync = (path) => {
			try {
				return (0, import___vite_browser_external$59.statSync)(path).isDirectory();
			} catch {
				return false;
			}
		};
		isDir$1 = (path) => stat$1(path).then((st) => st.isDirectory(), () => false);
		win32DefaultTmp = async (path) => {
			const { root } = (0, import___vite_browser_external$54.parse)(path);
			const tmp = (0, import___vite_browser_external$53.tmpdir)();
			const { root: tmpRoot } = (0, import___vite_browser_external$54.parse)(tmp);
			if (root.toLowerCase() === tmpRoot.toLowerCase()) return tmp;
			const driveTmp = (0, import___vite_browser_external$54.resolve)(root, "/temp");
			if (await isDir$1(driveTmp)) return driveTmp;
			return root;
		};
		win32DefaultTmpSync = (path) => {
			const { root } = (0, import___vite_browser_external$54.parse)(path);
			const tmp = (0, import___vite_browser_external$53.tmpdir)();
			const { root: tmpRoot } = (0, import___vite_browser_external$54.parse)(tmp);
			if (root.toLowerCase() === tmpRoot.toLowerCase()) return tmp;
			const driveTmp = (0, import___vite_browser_external$54.resolve)(root, "/temp");
			if (isDirSync(driveTmp)) return driveTmp;
			return root;
		};
		posixDefaultTmp = async () => (0, import___vite_browser_external$53.tmpdir)();
		posixDefaultTmpSync = () => (0, import___vite_browser_external$53.tmpdir)();
		defaultTmp = process.platform === "win32" ? win32DefaultTmp : posixDefaultTmp;
		defaultTmpSync = process.platform === "win32" ? win32DefaultTmpSync : posixDefaultTmpSync;
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/rimraf-move-remove.js
var import___vite_browser_external$52, lstat$1, rename, unlink$1, rmdir$1, uniqueFilename, unlinkFixEPERM, unlinkFixEPERMSync, rimrafMoveRemove, rimrafMoveRemoveDir, tmpUnlink, rimrafMoveRemoveSync, rimrafMoveRemoveDirSync, tmpUnlinkSync;
function init_rimraf_move_remove() {
	return (init_rimraf_move_remove = __esmMin((() => {
		import___vite_browser_external$52 = require___vite_browser_external();
		init_default_tmp();
		init_ignore_enoent();
		init_fs();
		init_readdir_or_error();
		init_fix_eperm();
		init_error();
		({lstat: lstat$1, rename, unlink: unlink$1, rmdir: rmdir$1} = promises);
		uniqueFilename = (path) => `.${(0, import___vite_browser_external$52.basename)(path)}.${Math.random()}`;
		unlinkFixEPERM = fixEPERM(unlink$1);
		unlinkFixEPERMSync = fixEPERMSync(import___vite_browser_external$59.unlinkSync);
		rimrafMoveRemove = async (path, opt) => {
			opt?.signal?.throwIfAborted();
			return await ignoreENOENT(lstat$1(path).then((stat) => rimrafMoveRemoveDir(path, opt, stat))) ?? true;
		};
		rimrafMoveRemoveDir = async (path, opt, ent) => {
			opt?.signal?.throwIfAborted();
			if (!opt.tmp) return rimrafMoveRemoveDir(path, {
				...opt,
				tmp: await defaultTmp(path)
			}, ent);
			if (path === opt.tmp && (0, import___vite_browser_external$52.parse)(path).root !== path) throw new Error("cannot delete temp directory used for deletion");
			const entries = ent.isDirectory() ? await readdirOrError(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !await opt.filter(path, ent)) return false;
				await ignoreENOENT(tmpUnlink(path, opt.tmp, unlinkFixEPERM));
				return true;
			}
			if (!(await Promise.all(entries.map((ent) => rimrafMoveRemoveDir((0, import___vite_browser_external$52.resolve)(path, ent.name), opt, ent)))).every((v) => v === true)) return false;
			if (opt.preserveRoot === false && path === (0, import___vite_browser_external$52.parse)(path).root) return false;
			if (opt.filter && !await opt.filter(path, ent)) return false;
			await ignoreENOENT(tmpUnlink(path, opt.tmp, rmdir$1));
			return true;
		};
		tmpUnlink = async (path, tmp, rm) => {
			const tmpFile = (0, import___vite_browser_external$52.resolve)(tmp, uniqueFilename(path));
			await rename(path, tmpFile);
			return await rm(tmpFile);
		};
		rimrafMoveRemoveSync = (path, opt) => {
			opt?.signal?.throwIfAborted();
			return ignoreENOENTSync(() => rimrafMoveRemoveDirSync(path, opt, (0, import___vite_browser_external$59.lstatSync)(path))) ?? true;
		};
		rimrafMoveRemoveDirSync = (path, opt, ent) => {
			opt?.signal?.throwIfAborted();
			if (!opt.tmp) return rimrafMoveRemoveDirSync(path, {
				...opt,
				tmp: defaultTmpSync(path)
			}, ent);
			const tmp = opt.tmp;
			if (path === opt.tmp && (0, import___vite_browser_external$52.parse)(path).root !== path) throw new Error("cannot delete temp directory used for deletion");
			const entries = ent.isDirectory() ? readdirOrErrorSync(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !opt.filter(path, ent)) return false;
				ignoreENOENTSync(() => tmpUnlinkSync(path, tmp, unlinkFixEPERMSync));
				return true;
			}
			let removedAll = true;
			for (const ent of entries) {
				const p = (0, import___vite_browser_external$52.resolve)(path, ent.name);
				removedAll = rimrafMoveRemoveDirSync(p, opt, ent) && removedAll;
			}
			if (!removedAll) return false;
			if (opt.preserveRoot === false && path === (0, import___vite_browser_external$52.parse)(path).root) return false;
			if (opt.filter && !opt.filter(path, ent)) return false;
			ignoreENOENTSync(() => tmpUnlinkSync(path, tmp, import___vite_browser_external$59.rmdirSync));
			return true;
		};
		tmpUnlinkSync = (path, tmp, rmSync) => {
			const tmpFile = (0, import___vite_browser_external$52.resolve)(tmp, uniqueFilename(path));
			(0, import___vite_browser_external$59.renameSync)(path, tmpFile);
			return rmSync(tmpFile);
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/rimraf-windows.js
var import___vite_browser_external$51, unlink, rmdir, lstat, rimrafWindowsFile, rimrafWindowsFileSync, rimrafWindowsDirRetry, rimrafWindowsDirRetrySync, rimrafWindowsDirMoveRemoveFallback, rimrafWindowsDirMoveRemoveFallbackSync, START, CHILD, FINISH, rimrafWindows, rimrafWindowsSync, rimrafWindowsDir, rimrafWindowsDirSync;
function init_rimraf_windows() {
	return (init_rimraf_windows = __esmMin((() => {
		import___vite_browser_external$51 = require___vite_browser_external();
		init_fix_eperm();
		init_fs();
		init_ignore_enoent();
		init_readdir_or_error();
		init_retry_busy();
		init_rimraf_move_remove();
		init_error();
		({unlink, rmdir, lstat} = promises);
		rimrafWindowsFile = retryBusy(fixEPERM(unlink));
		rimrafWindowsFileSync = retryBusySync(fixEPERMSync(import___vite_browser_external$59.unlinkSync));
		rimrafWindowsDirRetry = retryBusy(fixEPERM(rmdir));
		rimrafWindowsDirRetrySync = retryBusySync(fixEPERMSync(import___vite_browser_external$59.rmdirSync));
		rimrafWindowsDirMoveRemoveFallback = async (path, { filter, ...opt }) => {
			/* c8 ignore next */
			opt?.signal?.throwIfAborted();
			try {
				await rimrafWindowsDirRetry(path, opt);
				return true;
			} catch (er) {
				if (errorCode(er) === "ENOTEMPTY") return rimrafMoveRemove(path, opt);
				throw er;
			}
		};
		rimrafWindowsDirMoveRemoveFallbackSync = (path, { filter, ...opt }) => {
			opt?.signal?.throwIfAborted();
			try {
				rimrafWindowsDirRetrySync(path, opt);
				return true;
			} catch (er) {
				if (errorCode(er) === "ENOTEMPTY") return rimrafMoveRemoveSync(path, opt);
				throw er;
			}
		};
		START = Symbol("start");
		CHILD = Symbol("child");
		FINISH = Symbol("finish");
		rimrafWindows = async (path, opt) => {
			opt?.signal?.throwIfAborted();
			return await ignoreENOENT(lstat(path).then((stat) => rimrafWindowsDir(path, opt, stat, START))) ?? true;
		};
		rimrafWindowsSync = (path, opt) => {
			opt?.signal?.throwIfAborted();
			return ignoreENOENTSync(() => rimrafWindowsDirSync(path, opt, (0, import___vite_browser_external$59.lstatSync)(path), START)) ?? true;
		};
		rimrafWindowsDir = async (path, opt, ent, state = START) => {
			opt?.signal?.throwIfAborted();
			const entries = ent.isDirectory() ? await readdirOrError(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !await opt.filter(path, ent)) return false;
				await ignoreENOENT(rimrafWindowsFile(path, opt));
				return true;
			}
			const s = state === START ? CHILD : state;
			const removedAll = (await Promise.all(entries.map((ent) => rimrafWindowsDir((0, import___vite_browser_external$51.resolve)(path, ent.name), opt, ent, s)))).every((v) => v === true);
			if (state === START) return rimrafWindowsDir(path, opt, ent, FINISH);
			else if (state === FINISH) {
				if (opt.preserveRoot === false && path === (0, import___vite_browser_external$51.parse)(path).root) return false;
				if (!removedAll) return false;
				if (opt.filter && !await opt.filter(path, ent)) return false;
				await ignoreENOENT(rimrafWindowsDirMoveRemoveFallback(path, opt));
			}
			return true;
		};
		rimrafWindowsDirSync = (path, opt, ent, state = START) => {
			const entries = ent.isDirectory() ? readdirOrErrorSync(path) : null;
			if (!Array.isArray(entries)) {
				/* c8 ignore start */
				if (entries) {
					if (errorCode(entries) === "ENOENT") return true;
					if (errorCode(entries) !== "ENOTDIR") throw entries;
				}
				/* c8 ignore stop */
				if (opt.filter && !opt.filter(path, ent)) return false;
				ignoreENOENTSync(() => rimrafWindowsFileSync(path, opt));
				return true;
			}
			let removedAll = true;
			for (const ent of entries) {
				const s = state === START ? CHILD : state;
				const p = (0, import___vite_browser_external$51.resolve)(path, ent.name);
				removedAll = rimrafWindowsDirSync(p, opt, ent, s) && removedAll;
			}
			if (state === START) return rimrafWindowsDirSync(path, opt, ent, FINISH);
			else if (state === FINISH) {
				if (opt.preserveRoot === false && path === (0, import___vite_browser_external$51.parse)(path).root) return false;
				if (!removedAll) return false;
				if (opt.filter && !opt.filter(path, ent)) return false;
				ignoreENOENTSync(() => rimrafWindowsDirMoveRemoveFallbackSync(path, opt));
			}
			return true;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/rimraf-manual.js
var rimrafManual, rimrafManualSync;
function init_rimraf_manual() {
	return (init_rimraf_manual = __esmMin((() => {
		init_rimraf_posix();
		init_rimraf_windows();
		rimrafManual = process.platform === "win32" ? rimrafWindows : rimrafPosix;
		rimrafManualSync = process.platform === "win32" ? rimrafWindowsSync : rimrafPosixSync;
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/rimraf-native.js
var rm, rimrafNative, rimrafNativeSync;
function init_rimraf_native() {
	return (init_rimraf_native = __esmMin((() => {
		init_fs();
		({rm} = promises);
		rimrafNative = async (path, opt) => {
			await rm(path, {
				...opt,
				force: true,
				recursive: true
			});
			return true;
		};
		rimrafNativeSync = (path, opt) => {
			(0, import___vite_browser_external$59.rmSync)(path, {
				...opt,
				force: true,
				recursive: true
			});
			return true;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/use-native.js
var major, minor, hasNative$1, useNative$1, useNativeSync$1;
function init_use_native() {
	return (init_use_native = __esmMin((() => {
		[major = 0, minor = 0] = process.version.replace(/^v/, "").split(".").map((v) => parseInt(v, 10));
		hasNative$1 = major > 14 || major === 14 && minor >= 14;
		useNative$1 = !hasNative$1 || process.platform === "win32" ? () => false : (opt) => !opt?.signal && !opt?.filter;
		useNativeSync$1 = !hasNative$1 || process.platform === "win32" ? () => false : (opt) => !opt?.signal && !opt?.filter;
	})))();
}
// ../../common/temp/node_modules/.pnpm/rimraf@6.1.3/node_modules/rimraf/dist/esm/index.js
var wrap, wrapSync, nativeSync, native, manualSync, manual, windowsSync, windows, posixSync, posix, moveRemoveSync, moveRemove, rimrafSync, rimraf_, rimraf;
function init_esm$15() {
	return (init_esm$15 = __esmMin((() => {
		init_index_min();
		init_opt_arg();
		init_path_arg();
		init_rimraf_manual();
		init_rimraf_move_remove();
		init_rimraf_native();
		init_rimraf_posix();
		init_rimraf_windows();
		init_use_native();
		wrap = (fn) => async (path, opt) => {
			const options = optArg(opt);
			if (options.glob) path = await Ze(path, options.glob);
			if (Array.isArray(path)) return !!(await Promise.all(path.map((p) => fn(pathArg$1(p, options), options)))).reduce((a, b) => a && b, true);
			else return !!await fn(pathArg$1(path, options), options);
		};
		wrapSync = (fn) => (path, opt) => {
			const options = optArgSync(opt);
			if (options.glob) path = ts(path, options.glob);
			if (Array.isArray(path)) return !!path.map((p) => fn(pathArg$1(p, options), options)).reduce((a, b) => a && b, true);
			else return !!fn(pathArg$1(path, options), options);
		};
		nativeSync = wrapSync(rimrafNativeSync);
		native = Object.assign(wrap(rimrafNative), { sync: nativeSync });
		manualSync = wrapSync(rimrafManualSync);
		manual = Object.assign(wrap(rimrafManual), { sync: manualSync });
		windowsSync = wrapSync(rimrafWindowsSync);
		windows = Object.assign(wrap(rimrafWindows), { sync: windowsSync });
		posixSync = wrapSync(rimrafPosixSync);
		posix = Object.assign(wrap(rimrafPosix), { sync: posixSync });
		moveRemoveSync = wrapSync(rimrafMoveRemoveSync);
		moveRemove = Object.assign(wrap(rimrafMoveRemove), { sync: moveRemoveSync });
		rimrafSync = wrapSync((path, opt) => useNativeSync$1(opt) ? rimrafNativeSync(path, opt) : rimrafManualSync(path, opt));
		rimraf_ = wrap((path, opt) => useNative$1(opt) ? rimrafNative(path, opt) : rimrafManual(path, opt));
		rimraf = Object.assign(rimraf_, {
			rimraf: rimraf_,
			sync: rimrafSync,
			rimrafSync,
			manual,
			manualSync,
			native,
			nativeSync,
			posix,
			posixSync,
			windows,
			windowsSync,
			moveRemove,
			moveRemoveSync
		});
		rimraf.rimraf = rimraf;
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/opts-arg.js
var import___vite_browser_external$50, optsArg;
function init_opts_arg() {
	return (init_opts_arg = __esmMin((() => {
		import___vite_browser_external$50 = require___vite_browser_external();
		optsArg = (opts) => {
			if (!opts) opts = { mode: 511 };
			else if (typeof opts === "object") opts = {
				mode: 511,
				...opts
			};
			else if (typeof opts === "number") opts = { mode: opts };
			else if (typeof opts === "string") opts = { mode: parseInt(opts, 8) };
			else throw new TypeError("invalid options argument");
			const resolved = opts;
			const optsFs = opts.fs || {};
			opts.mkdir = opts.mkdir || optsFs.mkdir || import___vite_browser_external$50.mkdir;
			opts.mkdirAsync = opts.mkdirAsync ? opts.mkdirAsync : async (path, options) => {
				return new Promise((res, rej) => resolved.mkdir(path, options, (er, made) => er ? rej(er) : res(made)));
			};
			opts.stat = opts.stat || optsFs.stat || import___vite_browser_external$50.stat;
			opts.statAsync = opts.statAsync ? opts.statAsync : async (path) => new Promise((res, rej) => resolved.stat(path, (err, stats) => err ? rej(err) : res(stats)));
			opts.statSync = opts.statSync || optsFs.statSync || import___vite_browser_external$50.statSync;
			opts.mkdirSync = opts.mkdirSync || optsFs.mkdirSync || import___vite_browser_external$50.mkdirSync;
			return resolved;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/mkdirp-manual.js
var import___vite_browser_external$49, mkdirpManualSync, mkdirpManual;
function init_mkdirp_manual() {
	return (init_mkdirp_manual = __esmMin((() => {
		import___vite_browser_external$49 = require___vite_browser_external();
		init_opts_arg();
		mkdirpManualSync = (path, options, made) => {
			const parent = (0, import___vite_browser_external$49.dirname)(path);
			const opts = {
				...optsArg(options),
				recursive: false
			};
			if (parent === path) try {
				return opts.mkdirSync(path, opts);
			} catch (er) {
				const fer = er;
				if (fer && fer.code !== "EISDIR") throw er;
				return;
			}
			try {
				opts.mkdirSync(path, opts);
				return made || path;
			} catch (er) {
				const fer = er;
				if (fer && fer.code === "ENOENT") return mkdirpManualSync(path, opts, mkdirpManualSync(parent, opts, made));
				if (fer && fer.code !== "EEXIST" && fer && fer.code !== "EROFS") throw er;
				try {
					if (!opts.statSync(path).isDirectory()) throw er;
				} catch (_) {
					throw er;
				}
			}
		};
		mkdirpManual = Object.assign(async (path, options, made) => {
			const opts = optsArg(options);
			opts.recursive = false;
			const parent = (0, import___vite_browser_external$49.dirname)(path);
			if (parent === path) return opts.mkdirAsync(path, opts).catch((er) => {
				const fer = er;
				if (fer && fer.code !== "EISDIR") throw er;
			});
			return opts.mkdirAsync(path, opts).then(() => made || path, async (er) => {
				const fer = er;
				if (fer && fer.code === "ENOENT") return mkdirpManual(parent, opts).then((made) => mkdirpManual(path, opts, made));
				if (fer && fer.code !== "EEXIST" && fer.code !== "EROFS") throw er;
				return opts.statAsync(path).then((st) => {
					if (st.isDirectory()) return made;
					else throw er;
				}, () => {
					throw er;
				});
			});
		}, { sync: mkdirpManualSync });
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/find-made.js
var import___vite_browser_external$48, findMade, findMadeSync;
function init_find_made() {
	return (init_find_made = __esmMin((() => {
		import___vite_browser_external$48 = require___vite_browser_external();
		findMade = async (opts, parent, path) => {
			if (path === parent) return;
			return opts.statAsync(parent).then((st) => st.isDirectory() ? path : void 0, (er) => {
				const fer = er;
				return fer && fer.code === "ENOENT" ? findMade(opts, (0, import___vite_browser_external$48.dirname)(parent), parent) : void 0;
			});
		};
		findMadeSync = (opts, parent, path) => {
			if (path === parent) return;
			try {
				return opts.statSync(parent).isDirectory() ? path : void 0;
			} catch (er) {
				const fer = er;
				return fer && fer.code === "ENOENT" ? findMadeSync(opts, (0, import___vite_browser_external$48.dirname)(parent), parent) : void 0;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/mkdirp-native.js
var import___vite_browser_external$47, mkdirpNativeSync, mkdirpNative;
function init_mkdirp_native() {
	return (init_mkdirp_native = __esmMin((() => {
		import___vite_browser_external$47 = require___vite_browser_external();
		init_find_made();
		init_mkdirp_manual();
		init_opts_arg();
		mkdirpNativeSync = (path, options) => {
			const opts = optsArg(options);
			opts.recursive = true;
			if ((0, import___vite_browser_external$47.dirname)(path) === path) return opts.mkdirSync(path, opts);
			const made = findMadeSync(opts, path);
			try {
				opts.mkdirSync(path, opts);
				return made;
			} catch (er) {
				const fer = er;
				if (fer && fer.code === "ENOENT") return mkdirpManualSync(path, opts);
				else throw er;
			}
		};
		mkdirpNative = Object.assign(async (path, options) => {
			const opts = {
				...optsArg(options),
				recursive: true
			};
			if ((0, import___vite_browser_external$47.dirname)(path) === path) return await opts.mkdirAsync(path, opts);
			return findMade(opts, path).then((made) => opts.mkdirAsync(path, opts).then((m) => made || m).catch((er) => {
				const fer = er;
				if (fer && fer.code === "ENOENT") return mkdirpManual(path, opts);
				else throw er;
			}));
		}, { sync: mkdirpNativeSync });
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/path-arg.js
var import___vite_browser_external$46, platform, pathArg;
function init_path_arg$1() {
	return (init_path_arg$1 = __esmMin((() => {
		import___vite_browser_external$46 = require___vite_browser_external();
		platform = {}.__TESTING_MKDIRP_PLATFORM__ || process.platform;
		pathArg = (path) => {
			if (/\0/.test(path)) throw Object.assign(/* @__PURE__ */ new TypeError("path must be a string without null bytes"), {
				path,
				code: "ERR_INVALID_ARG_VALUE"
			});
			path = (0, import___vite_browser_external$46.resolve)(path);
			if (platform === "win32") {
				const badWinChars = /[*|"<>?:]/;
				const { root } = (0, import___vite_browser_external$46.parse)(path);
				if (badWinChars.test(path.substring(root.length))) throw Object.assign(/* @__PURE__ */ new Error("Illegal characters in path."), {
					path,
					code: "EINVAL"
				});
			}
			return path;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/use-native.js
var import___vite_browser_external$45, versArr, hasNative, useNativeSync, useNative;
function init_use_native$1() {
	return (init_use_native$1 = __esmMin((() => {
		import___vite_browser_external$45 = require___vite_browser_external();
		init_opts_arg();
		versArr = ({}.__TESTING_MKDIRP_NODE_VERSION__ || process.version).replace(/^v/, "").split(".");
		hasNative = +versArr[0] > 10 || +versArr[0] === 10 && +versArr[1] >= 12;
		useNativeSync = !hasNative ? () => false : (opts) => optsArg(opts).mkdirSync === import___vite_browser_external$45.mkdirSync;
		useNative = Object.assign(!hasNative ? () => false : (opts) => optsArg(opts).mkdir === import___vite_browser_external$45.mkdir, { sync: useNativeSync });
	})))();
}
// ../../common/temp/node_modules/.pnpm/mkdirp@3.0.1/node_modules/mkdirp/dist/mjs/index.js
var mkdirpSync;
function init_mjs$3() {
	return (init_mjs$3 = __esmMin((() => {
		init_mkdirp_manual();
		init_mkdirp_native();
		init_opts_arg();
		init_path_arg$1();
		init_use_native$1();
		mkdirpSync = (path, opts) => {
			path = pathArg(path);
			const resolved = optsArg(opts);
			return useNativeSync(resolved) ? mkdirpNativeSync(path, resolved) : mkdirpManualSync(path, resolved);
		};
		Object.assign(async (path, opts) => {
			path = pathArg(path);
			const resolved = optsArg(opts);
			return useNative(resolved) ? mkdirpNative(path, resolved) : mkdirpManual(path, resolved);
		}, {
			mkdirpSync,
			mkdirpNative,
			mkdirpNativeSync,
			mkdirpManual,
			mkdirpManualSync,
			sync: mkdirpSync,
			native: mkdirpNative,
			nativeSync: mkdirpNativeSync,
			manual: mkdirpManual,
			manualSync: mkdirpManualSync,
			useNative,
			useNativeSync
		});
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+fixture@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/fixture/dist/esm/fixture.js
var import___vite_browser_external$43, import___vite_browser_external$44, validateDirContents, assertValidContent, rawToType, rawToFixture, isSymlinkF, isLinkF, isDirF, isFileF, Fixture, isDir;
function init_fixture() {
	return (init_fixture = __esmMin((() => {
		init_mjs$3();
		import___vite_browser_external$43 = require___vite_browser_external();
		import___vite_browser_external$44 = require___vite_browser_external();
		validateDirContents = (content, seen) => {
			for (const [f, v] of Object.entries(content)) {
				const t = rawToType(v);
				if (v && typeof v === "object" && t === "dir" && !(v instanceof Fixture)) {
					const r = v;
					if (seen.has(r)) throw new Error("cycle detected in t.fixture contents at " + f);
					seen.add(r);
					validateDirContents(r, seen);
				}
			}
		};
		assertValidContent = (type, content) => {
			switch (type) {
				case "dir":
					if (!content || typeof content !== "object") throw new TypeError("dir fixture must have object content");
					validateDirContents(content, /* @__PURE__ */ new Set([content]));
					break;
				case "file":
					if (typeof content !== "string" && !Buffer.isBuffer(content) && !(content instanceof Uint8Array)) throw new TypeError("file fixture must have string/buffer content");
					break;
				case "link":
				case "symlink":
					if (typeof content !== "string") throw new TypeError(type + " fixture must have string target");
					break;
				default: throw new Error("invalid fixture type: " + type);
			}
		};
		rawToType = (f) => {
			if (f instanceof Fixture) return f.type;
			else if (typeof f === "string" || Buffer.isBuffer(f) || f instanceof Uint8Array) return "file";
			else if (f && typeof f === "object") return "dir";
			throw new Error("invalid fixture type: " + f);
		};
		rawToFixture = (f) => f instanceof Fixture ? f : new Fixture(rawToType(f), f);
		isSymlinkF = (f) => f.type === "symlink";
		isLinkF = (f) => f.type === "link";
		isDirF = (f) => f.type === "dir";
		isFileF = (f) => f.type === "file";
		Fixture = class Fixture {
			type;
			content;
			constructor(type, content) {
				assertValidContent(type, content);
				this.type = type;
				this.content = content;
			}
			get [Symbol.toStringTag]() {
				return "Fixture<" + this.type + ">";
			}
			static make(abs, content, symlinks = null) {
				const f = rawToFixture(content);
				const isRoot = symlinks === null;
				symlinks = symlinks || {};
				if (isSymlinkF(f)) symlinks[abs] = f.content;
				else if (isLinkF(f)) (0, import___vite_browser_external$43.linkSync)((0, import___vite_browser_external$44.resolve)((0, import___vite_browser_external$44.dirname)(abs), f.content), abs);
				else if (isDirF(f)) {
					mkdirpSync(abs);
					for (const [name, fixture] of Object.entries(f.content)) Fixture.make(`${abs}/${name}`, fixture, symlinks);
				} else if (isFileF(f)) (0, import___vite_browser_external$43.writeFileSync)(abs, f.content);
				else throw new Error("uknown fixture type: " + f.type);
				/* c8 ignore stop */
				if (isRoot) for (const [abs, target] of Object.entries(symlinks)) (0, import___vite_browser_external$43.symlinkSync)(target, abs, isDir(abs, target) ? "junction" : "file");
			}
		};
		isDir = (abs, target) => {
			try {
				return (0, import___vite_browser_external$43.statSync)((0, import___vite_browser_external$44.resolve)((0, import___vite_browser_external$44.dirname)(abs), target)).isDirectory();
			} catch (er) {
				return false;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+fixture@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/fixture/dist/esm/index.js
var import___vite_browser_external$42, TestFixtures, plugin$8;
function init_esm$16() {
	return (init_esm$16 = __esmMin((() => {
		init_esm$30();
		import___vite_browser_external$42 = require___vite_browser_external();
		init_esm$15();
		init_fixture();
		TestFixtures = class TestFixtures {
			#t;
			static #refs = /* @__PURE__ */ new Map();
			#testdir;
			#didOnEOF = false;
			#createdTestdir = false;
			#saveFixture = false;
			constructor(t, opts) {
				TestFixtures.#refs.set(t, this);
				this.#testdir = opts.testdir || TestFixtures.#getTestdir(t);
				if (opts.saveFixture !== void 0) this.#saveFixture = !!opts.saveFixture;
				else this.#saveFixture = env.TAP_SAVE_FIXTURE === "1";
				this.#t = t;
			}
			/**
			* Create a fixture object for use in a
			* {@link @tapjs/fixture!index.TestFixtures#testdir} method.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			fixture(type, content) {
				return new Fixture(type, content);
			}
			/**
			* Set whether the fixture should be saved or not
			*
			* Must be set *BEFORE* calling
			* {@link @tapjs/fixture!index.TestFixtures#testdir}, or it will not have any
			* effect.
			*/
			set saveFixture(save) {
				this.#saveFixture = save;
			}
			get saveFixture() {
				return this.#saveFixture;
			}
			/**
			* Create a test directory, optionally filling it up with contents
			*
			* The testdir will be automatically deleted at the end of the test.
			*
			* To _not_ delete the directory after the test, use the
			* `saveFixture: true` option when creating the test, or specify
			* `--save-fixture` on the command line or in the tap configuration.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			testdir(content) {
				const dir = (0, import___vite_browser_external$42.resolve)(this.testdirName);
				rimrafSync(dir);
				Fixture.make(dir, content || {});
				this.#createdTestdir = true;
				if (!this.#didOnEOF && !this.#saveFixture) {
					this.#didOnEOF = true;
					const { onEOF } = this.#t;
					this.#t.onEOF = async () => {
						this.#t.onEOF = onEOF;
						const rel = (0, import___vite_browser_external$42.relative)(process.cwd(), dir);
						if (rel === "" || rel === ".." || rel.startsWith(`..${import___vite_browser_external$42.sep}`)) process.chdir((0, import___vite_browser_external$42.dirname)(dir));
						await onEOF();
						await rimraf(dir);
					};
				}
				return dir;
			}
			/**
			* The name of the folder that this test will use with
			* {@link @tapjs/fixture!index.TestFixtures#testdir}.
			*
			* By default, it uses a folder name based on the name of the test file
			* and subtest, within \`.tap/fixtures\` in the root of the project.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			get testdirName() {
				return this.#testdir;
			}
			set testdirName(td) {
				if (this.#createdTestdir && td !== this.#testdir) this.#didOnEOF = false;
				this.#testdir = td;
			}
			static #getTestdir(t) {
				const re = /[^a-zA-Z0-9\._\-]+/gi;
				const p = t.parent && TestFixtures.#refs.get(t.parent);
				if (!p) {
					const main = mainScript();
					/* c8 ignore start */
					const root = env.TAP_CWD || cwd;
					/* c8 ignore stop */
					const name = [
						(0, import___vite_browser_external$42.dirname)((0, import___vite_browser_external$42.relative)(root, main)),
						(0, import___vite_browser_external$42.basename)(main),
						...argv.slice(2)
					].join(" ").trim().replace(re, "-");
					return (0, import___vite_browser_external$42.resolve)(root, ".tap/fixtures", name);
				}
				/* c8 ignore start */
				const name = t.name || "unnamed test";
				/* c8 ignore stop */
				return `${p.testdirName}-${name.replace(re, "-")}`;
			}
		};
		plugin$8 = (t, opts) => new TestFixtures(t, opts);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+intercept@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/intercept/dist/esm/index.js
var notConfig, Interceptor, plugin$7;
function init_esm$17() {
	return (init_esm$17 = __esmMin((() => {
		init_esm$8();
		init_esm$3();
		notConfig = (m, property, caller) => {
			const s = typeof property === "string" ? `'${property}'` : property.toString();
			const er = /* @__PURE__ */ new Error(`Cannot ${m} ${s}, defined {configurable:false}`);
			Error.captureStackTrace(er, caller);
			return er;
		};
		Interceptor = class {
			#t;
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			constructor(t) {
				this.#t = t;
			}
			/**
			* Intercept and track object property sets and gets.
			*
			* If a PropertyDescriptor is set, then it will be used as the replacement
			* value. Otherwise, the original descriptor will be used.
			*
			* If the `strictMode` param is set, then attempts to write to read-only
			* properties will throw an error.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			intercept(obj, prop, desc, strictMode = true) {
				const resList = [];
				let orig = Object.getOwnPropertyDescriptor(obj, prop);
				let src = obj;
				while (!orig && src) if (!(orig = Object.getOwnPropertyDescriptor(src, prop))) src = Object.getPrototypeOf(src);
				if (orig && !orig.configurable) throw notConfig("intercept property", prop, this.#bt().intercept);
				let restore;
				if (!orig || src !== obj) restore = () => {
					delete obj[prop];
					restore = () => {};
				};
				else restore = () => {
					Object.defineProperty(obj, prop, orig);
					restore = () => {};
				};
				if (this.#t.t?.pluginLoaded(plugin$15)) this.#t.t?.teardown(restore);
				if (!desc) desc = orig ? { ...orig } : {
					value: void 0,
					configurable: true,
					writable: true,
					enumerable: true
				};
				const base = desc;
				const interceptor = {
					enumerable: desc.enumerable,
					configurable: true,
					get() {
						let threw = true;
						let success = false;
						let value;
						try {
							value = base.get ? base.get.call(obj) : base.value;
							threw = false;
							success = true;
						} finally {
							resList.push({
								receiver: this,
								type: "get",
								at: at$2(interceptor.get),
								stack: captureString(interceptor.get),
								value,
								threw,
								success
							});
							if (!threw) return value;
						}
					},
					set(value) {
						let threw = true;
						let success = false;
						try {
							if (base.set) {
								base.set.call(obj, value);
								success = true;
							} else if (base.get) {
								if (strictMode) {
									const er = /* @__PURE__ */ new TypeError(`Cannot set property '${String(prop)}' of ${Object.prototype.toString.call(obj)} which has only a getter`);
									Error.captureStackTrace(er, interceptor.set);
									throw er;
								}
							} else if (base.writable) {
								base.value = value;
								success = true;
							} else if (strictMode) {
								const er = /* @__PURE__ */ new TypeError(`Cannot assign to read only property '${String(prop)}' of ${Object.prototype.toString.call(obj)}`);
								Error.captureStackTrace(er, interceptor.set);
								throw er;
							}
							threw = false;
						} finally {
							resList.push({
								receiver: this,
								type: "set",
								at: at$2(interceptor.set),
								stack: captureString(interceptor.set),
								value,
								success,
								threw
							});
						}
					}
				};
				Object.defineProperty(obj, prop, interceptor);
				return Object.assign(() => {
					const r = resList.slice();
					resList.length = 0;
					return r;
				}, { restore: () => restore() });
			}
			/**
			* Intercept calls to a method to track the arguments, call site,
			* and return/throw status, and replace the implementation.
			*
			* By default, the method is set to a no-op. To retain the method behavior,
			* pass the current value of the method as the third argument.  For example:
			*
			* ```
			* const results = t.capture(obj, 'foo', obj.foo)
			* ```
			*
			* Automatically restores at `t.teardown()` if the `@tapjs/after`
			* plugin is not disabled.  Otherwise, it is important to call the
			* `restore()` method on the returned function when you are done capturing.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			capture(obj, method, impl = (..._) => {}) {
				const prop = Object.getOwnPropertyDescriptor(obj, method);
				if (prop && !prop.configurable) throw notConfig("capture method", method, this.#bt().capture);
				let restore = prop ? () => {
					Object.defineProperty(obj, method, prop);
					restore = () => {};
				} : () => {
					delete obj[method];
					restore = () => {};
				};
				if (this.#t.t?.pluginLoaded(plugin$15)) this.#t.t?.teardown(restore);
				const fn = Object.assign(this.captureFn(impl), { restore: () => restore() });
				Object.defineProperty(obj, method, {
					enumerable: prop ? prop.enumerable : true,
					writable: true,
					value: fn,
					configurable: true
				});
				return Object.assign(() => {
					const r = fn.calls.slice();
					fn.calls.length = 0;
					return r;
				}, {
					restore: () => restore(),
					calls: fn.calls,
					args: () => {
						const r = fn.calls.slice();
						fn.calls.length = 0;
						return r.map(({ args }) => args);
					}
				});
			}
			/**
			* Just wrap the function and return it.  Does not have any
			* logic to restore, since it's not actually modifying anything.
			* The results hang off the function as the 'calls' property.
			*
			* The added `fn.args()` method will return an array of the arguments
			* passed to each call since the last time it was inspected.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			captureFn(original) {
				const calls = [];
				const args = () => calls.map(({ args }) => args);
				return Object.assign(function wrapped(...args) {
					const res = {
						receiver: this,
						args,
						at: at$2(wrapped),
						stack: captureString(wrapped)
					};
					try {
						const returned = res;
						returned.returned = original.call(this, ...args);
						returned.threw = false;
						calls.push(res);
						return returned.returned;
					} finally {
						if (res.threw !== false) {
							res.threw = true;
							calls.push(res);
						}
					}
				}, {
					calls,
					args
				});
			}
		};
		plugin$7 = (t) => new Interceptor(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/walk-up-path@4.0.0/node_modules/walk-up-path/dist/esm/index.js
var import___vite_browser_external$41, walkUp;
function init_esm$18() {
	return (init_esm$18 = __esmMin((() => {
		import___vite_browser_external$41 = require___vite_browser_external();
		walkUp = function* (path) {
			for (path = (0, import___vite_browser_external$41.resolve)(path); path;) {
				yield path;
				const pp = (0, import___vite_browser_external$41.dirname)(path);
				if (pp === path) break;
				else path = pp;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/mock-require.js
var import___vite_browser_external$39, import___vite_browser_external$40, CorrectModule, MockedModule, Mocker, mockRequire$1;
function init_mock_require() {
	return (init_mock_require = __esmMin((() => {
		init_esm$3();
		import___vite_browser_external$39 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$40 = require___vite_browser_external();
		init_esm$18();
		CorrectModule = import___vite_browser_external$39.default;
		MockedModule = class MockedModule extends CorrectModule {
			#resolve;
			#mocker;
			constructor(id, parent, mocker) {
				super(id, parent);
				this.filename ??= id;
				this.#resolve = (0, import___vite_browser_external$39.createRequire)(this.filename).resolve;
				if (parent instanceof MockedModule && parent.#mocker) this.#mocker = parent.#mocker;
				else if (mocker) this.#mocker = mocker;
				else throw new Error("no mocker provided to MockedModule");
				/* c8 ignore stop */
			}
			/**
			* Override require() to perform our mocked require
			*/
			require(id) {
				const requiredFilePath = this.#resolve(id);
				if (this.#mocker.hasMock(requiredFilePath)) return this.#mocker.getMock(requiredFilePath);
				if ((0, import___vite_browser_external$39.isBuiltin)(requiredFilePath)) return super.require(id);
				const s = this.#mocker.getSeen(requiredFilePath);
				if (s) return s.exports;
				const mod = new MockedModule(requiredFilePath, this);
				this.#mocker.setSeen(requiredFilePath, mod);
				mod.load(requiredFilePath);
				return mod.exports;
			}
		};
		Mocker = class {
			#mocks = /* @__PURE__ */ new Map();
			#seen = /* @__PURE__ */ new Map();
			module;
			constructor(parentFileName, fileName, mocks = {}) {
				const require = (0, import___vite_browser_external$39.createRequire)(parentFileName);
				const filePath = require.resolve(fileName);
				for (const [key, mock] of Object.entries(mocks)) {
					const mockFilePath = require.resolve(key);
					this.#mocks.set(mockFilePath, mock);
					if (mockFilePath.startsWith("node:")) {
						const bare = mockFilePath.substring(5);
						if (!(bare in mocks) && (0, import___vite_browser_external$39.isBuiltin)(bare)) this.#mocks.set(bare, mock);
					} else if ((0, import___vite_browser_external$39.isBuiltin)(mockFilePath)) {
						const prefixed = `node:${mockFilePath}`;
						if (!(prefixed in mocks)) this.#mocks.set(prefixed, mock);
					}
				}
				this.#seen = /* @__PURE__ */ new Map();
				const callerModule = CorrectModule._cache[parentFileName];
				let p;
				/* c8 ignore start */
				if (callerModule) p = callerModule;
				else {
					/* c8 ignore stop */
					p = new import___vite_browser_external$39.default(parentFileName);
					p.filename = parentFileName;
					p.loaded = true;
					p.paths = [...walkUp((0, import___vite_browser_external$40.dirname)(parentFileName))].map((path) => (0, import___vite_browser_external$40.resolve)(path, "node_modules"));
				}
				this.module = new MockedModule(filePath, p, this);
				this.module.load(filePath);
			}
			/**
			* Return the module we've previously loaded from the specified filePath,
			* or undefined if it's new.
			*/
			getSeen(filePath) {
				return this.#seen.get(filePath);
			}
			/**
			* Set the module in the internal cache once loaded
			*/
			setSeen(filePath, mod) {
				this.#seen.set(filePath, mod);
			}
			/**
			* returns true if the set of mocks includes the specified ID
			*/
			hasMock(id) {
				return this.#mocks.has(id);
			}
			/**
			* Get the mock at the specified identifier, or undefined if it's not mocked
			*/
			getMock(id) {
				return this.#mocks.get(id);
			}
		};
		mockRequire$1 = (module, mocks = {}, caller = mockRequire$1) => {
			const needIgnoreTap = !getIgnoredPackages().includes("@tapjs");
			if (needIgnoreTap) addIgnoredPackage("@tapjs");
			const at = at$2(caller);
			if (needIgnoreTap) removeIgnoredPackage("@tapjs");
			const file = at?.absoluteFileName;
			if (!file) throw new Error("could not get current call site");
			return new Mocker(file, module, mocks).module.exports;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/resolve-import@2.4.0/node_modules/resolve-import/dist/esm/resolve-import-sync.min.js
var import___vite_browser_external$30, import___vite_browser_external$31, import___vite_browser_external$32, import___vite_browser_external$33, import___vite_browser_external$34, import___vite_browser_external$35, import___vite_browser_external$36, import___vite_browser_external$37, import___vite_browser_external$38, X, u, h$1, z$1, $$1, P$1, yt, xt, Y$1, Z$1, tt, rt, vt, Et, Pt, et, L$1, A$1, j$1, g$4, k$1, T$1, D, it, st, C, v$1, Ut, S$1, M$1, J$1, N$1, y$1, l, x, Mt, G$1;
function init_resolve_import_sync_min() {
	return (init_resolve_import_sync_min = __esmMin((() => {
		import___vite_browser_external$30 = require___vite_browser_external();
		import___vite_browser_external$31 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$32 = require___vite_browser_external();
		import___vite_browser_external$33 = require___vite_browser_external();
		import___vite_browser_external$34 = require___vite_browser_external();
		import___vite_browser_external$35 = /* @__PURE__ */ __toESM(require___vite_browser_external(), 1);
		import___vite_browser_external$36 = require___vite_browser_external();
		import___vite_browser_external$37 = require___vite_browser_external();
		import___vite_browser_external$38 = require___vite_browser_external();
		X = (t) => typeof t == "object" || t.startsWith("file://") ? (0, import___vite_browser_external$33.fileURLToPath)(t) : t;
		u = async (t) => {
			try {
				return (await (0, import___vite_browser_external$38.stat)(X(t))).isFile();
			} catch {
				return !1;
			}
		};
		h$1 = (t) => {
			try {
				return (0, import___vite_browser_external$30.statSync)(X(t)).isFile();
			} catch {
				return !1;
			}
		};
		z$1 = typeof process == "object" && process && process.platform === "win32";
		$$1 = (t) => /^\.\.?\//.test(t) || z$1 && /^\.\.?\\/.test(t);
		P$1 = function* (t) {
			for (t = (0, import___vite_browser_external$36.resolve)(t); t;) {
				yield t;
				let e = (0, import___vite_browser_external$36.dirname)(t);
				if (e === t) break;
				t = e;
			}
		};
		yt = async (t) => {
			try {
				return (await (0, import___vite_browser_external$38.stat)(t)).isDirectory();
			} catch {
				return !1;
			}
		};
		xt = (t) => {
			try {
				return (0, import___vite_browser_external$30.statSync)(t).isDirectory();
			} catch {
				return !1;
			}
		};
		Y$1 = async (t, e) => {
			for (let o of P$1((0, import___vite_browser_external$32.dirname)(e))) {
				let r = (0, import___vite_browser_external$32.resolve)(o, "node_modules") + import___vite_browser_external$32.sep, i = t === null ? r : (t ? (0, import___vite_browser_external$32.resolve)(r, t) : r) + import___vite_browser_external$32.sep;
				if (await yt(i)) try {
					return await (0, import___vite_browser_external$38.realpath)(i) + import___vite_browser_external$32.sep;
				} catch {}
			}
		};
		Z$1 = (t, e) => {
			for (let o of P$1((0, import___vite_browser_external$32.dirname)(e))) {
				let r = (0, import___vite_browser_external$32.resolve)(o, "node_modules") + import___vite_browser_external$32.sep, i = t === null ? r : (t ? (0, import___vite_browser_external$32.resolve)(r, t) : r) + import___vite_browser_external$32.sep;
				if (xt(i)) try {
					return (0, import___vite_browser_external$30.realpathSync)(i) + import___vite_browser_external$32.sep;
				} catch {}
			}
		};
		tt = async (t) => {
			try {
				return JSON.parse(await (0, import___vite_browser_external$38.readFile)(t, "utf8"));
			} catch {
				return null;
			}
		};
		rt = (t) => {
			try {
				return JSON.parse((0, import___vite_browser_external$30.readFileSync)(t, "utf8"));
			} catch {
				return null;
			}
		};
		vt = (t) => !!t && (typeof t == "object" || typeof t == "string");
		Et = (t) => {
			if (!t || typeof t != "object" || Array.isArray(t)) return !1;
			for (let e in t) if (!e.startsWith("#")) return !1;
			return !0;
		};
		Pt = (t) => !!t && typeof t == "object" && (typeof t.name == "string" || typeof t.name > "u") && (typeof t.main == "string" || typeof t.main > "u") && (typeof t.module == "string" || typeof t.module > "u") && (typeof t.exports > "u" || vt(t.exports)) && (typeof t.imports > "u" || Et(t.imports));
		et = (t) => Pt(t) ? t : null;
		L$1 = async (t) => et(await tt(t));
		A$1 = (t) => et(rt(t));
		j$1 = (t, e) => {
			let o = Object.keys(e).filter((r) => r.length <= t.length).sort((r, i) => i.length - r.length).map((r) => [r, r.split("*")]).filter(([, r]) => r.length === 2);
			for (let [r, [i, a]] of o) if (t.startsWith(i) && t.endsWith(a)) return [r, t.substring(i.length, t.length - a.length)];
			return null;
		};
		g$4 = (t, e) => {
			if (t === null || typeof t == "string") return t;
			if (Array.isArray(t)) {
				for (let r of t) {
					let i = g$4(r, e);
					if (i) return i;
				}
				return null;
			}
			let o = /* @__PURE__ */ new Set(["default"]);
			for (let r of e.conditions ?? ["import", "node"]) r.startsWith("!") ? o.delete(r.slice(1)) : o.add(r);
			for (let [r, i] of Object.entries(t)) if (o.has(r)) return g$4(i, e);
			return null;
		};
		k$1 = (t, e, o, r, i) => {
			let a = t ? t === "." || t.startsWith("./") ? t : `./${t}` : ".";
			if (typeof e == "string" || Array.isArray(e)) {
				let m = a === "." && g$4(e, i);
				if (!m) throw N$1(a, o, r);
				return m;
			}
			if (a === ".") {
				let m = g$4(e, i);
				if (m) return m;
			}
			let s = e, n = s[a];
			if (n !== void 0) {
				let m = g$4(n, i);
				if (!m) throw N$1(a, o, r);
				return m;
			}
			let f = j$1(a, s);
			if (f) {
				let [m, p] = f, c = g$4(s[m], i);
				if (!c) throw N$1(a, o, r);
				return c.replace(/\*/g, p);
			}
			throw N$1(a, o, r);
		};
		T$1 = (t, e, o) => {
			let { originalParent: r } = o, i = t?.match(/^(@[^\/]+\/[^\/]+|[^\/]+)(?:\/(.*))?$/), [, a, s] = t === null ? [
				,
				null,
				""
			] : i || [
				"",
				"",
				""
			], n = Z$1(a, e);
			if (!n) throw y$1(a, r);
			let f = (0, import___vite_browser_external$32.resolve)(n, "index.js"), m = (0, import___vite_browser_external$32.resolve)(n, "package.json"), p = A$1(m), c = s ? (0, import___vite_browser_external$32.resolve)(n, s) : !1;
			if (!p) if (c) {
				if (h$1(c)) return (0, import___vite_browser_external$33.pathToFileURL)(c);
				throw l(c, r);
			} else {
				if (h$1(f)) return (0, import___vite_browser_external$33.pathToFileURL)(f);
				throw y$1(n, r);
			}
			if (p.exports) {
				let w = k$1(s, p.exports, m, r, o), d = (0, import___vite_browser_external$32.resolve)(n, w);
				if (h$1(d)) return (0, import___vite_browser_external$33.pathToFileURL)(d);
				throw l(d, r);
			} else if (c) {
				if (h$1(c)) return (0, import___vite_browser_external$33.pathToFileURL)(c);
				throw l(c, r);
			} else if (p.main) {
				let w = (0, import___vite_browser_external$32.resolve)(n, p.main);
				if (h$1(w)) return (0, import___vite_browser_external$33.pathToFileURL)(w);
				if (h$1(f)) return (0, import___vite_browser_external$33.pathToFileURL)(f);
				throw y$1(n, r);
			} else {
				if (h$1(f)) return (0, import___vite_browser_external$33.pathToFileURL)(f);
				throw y$1(n, r);
			}
		};
		D = async (t, e, o) => {
			let { originalParent: r } = o, i = t?.match(/^(@[^\/]+\/[^\/]+|[^\/]+)(?:\/(.*))?$/), [, a, s] = t === null ? [
				,
				null,
				""
			] : i || [
				"",
				"",
				""
			], n = await Y$1(a, e);
			if (!n) throw y$1(a, r);
			let f = (0, import___vite_browser_external$36.resolve)(n, "index.js"), m = (0, import___vite_browser_external$36.resolve)(n, "package.json"), p = await L$1(m), c = s ? (0, import___vite_browser_external$36.resolve)(n, s) : !1;
			if (!p) if (c) {
				if (await u(c)) return (0, import___vite_browser_external$37.pathToFileURL)(c);
				throw l(c, r);
			} else {
				if (await u(f)) return (0, import___vite_browser_external$37.pathToFileURL)(f);
				throw y$1(n, r);
			}
			if (p.exports) {
				let w = k$1(s, p.exports, m, r, o), d = (0, import___vite_browser_external$36.resolve)(n, w);
				if (await u(d)) return (0, import___vite_browser_external$37.pathToFileURL)(d);
				throw l(d, r);
			} else if (c) {
				if (await u(c)) return (0, import___vite_browser_external$37.pathToFileURL)(c);
				throw l(c, r);
			} else if (p.main) {
				let w = (0, import___vite_browser_external$36.resolve)(n, p.main);
				if (await u(w)) return (0, import___vite_browser_external$37.pathToFileURL)(w);
				if (await u(f)) return (0, import___vite_browser_external$37.pathToFileURL)(f);
				throw y$1(n, r);
			} else {
				if (await u(f)) return (0, import___vite_browser_external$37.pathToFileURL)(f);
				throw y$1(n, r);
			}
		};
		it = (t, e, o) => {
			let { originalParent: r } = o, i = t.match(/^(@[^\/]+\/[^\/]+|[^\/]+)(?:\/(.*))?$/);
			if (!i) throw M$1(t);
			for (let a of P$1((0, import___vite_browser_external$32.dirname)(e))) {
				let s = (0, import___vite_browser_external$32.resolve)(a, "package.json"), n = A$1(s);
				if (n) {
					if (n.name && n.exports) {
						let [, f, m] = i;
						if (f === n.name) {
							let p = k$1(m, n.exports, s, r, o), c = (0, import___vite_browser_external$32.resolve)(a, p);
							if (h$1(c)) return (0, import___vite_browser_external$33.pathToFileURL)(c);
							throw l(c, r);
						}
					}
					if (t.startsWith("#")) {
						if (!n.imports) throw x(t, s, r);
						let f = n.imports[t];
						if (f !== void 0) {
							let E = g$4(f, o);
							if (!E) throw x(t, s, r);
							return E.startsWith("#") ? T$1(null, e, o) : G$1(E, s, o);
						}
						let m = j$1(t, n.imports);
						if (!m) throw x(t, s, r);
						let [p, c] = m, w = n.imports[p], d = g$4(w, o);
						if (!d) throw x(t, s, r);
						if (d.startsWith("#")) return T$1(null, e, o);
						return G$1(d.replace(/\*/g, c), s, o);
					}
					break;
				}
			}
			return T$1(t, e, o);
		};
		st = async (t, e, o) => {
			let { originalParent: r } = o, i = t.match(/^(@[^\/]+\/[^\/]+|[^\/]+)(?:\/(.*))?$/);
			if (!i) throw M$1(t);
			for (let a of P$1((0, import___vite_browser_external$36.dirname)(e))) {
				let s = (0, import___vite_browser_external$36.resolve)(a, "package.json"), n = await L$1(s);
				if (n) {
					if (n.name && n.exports) {
						let [, f, m] = i;
						if (f === n.name) {
							let p = k$1(m, n.exports, s, r, o), c = (0, import___vite_browser_external$36.resolve)(a, p);
							if (await u(c)) return (0, import___vite_browser_external$37.pathToFileURL)(c);
							throw l(c, r);
						}
					}
					if (t.startsWith("#")) {
						if (!n.imports) throw x(t, s, r);
						let f = n.imports[t];
						if (f !== void 0) {
							let E = g$4(f, o);
							if (!E) throw x(t, s, r);
							return E.startsWith("#") ? D(null, e, o) : S$1(E, s, o);
						}
						let m = j$1(t, n.imports);
						if (!m) throw x(t, s, r);
						let [p, c] = m, w = n.imports[p], d = g$4(w, o);
						if (!d) throw x(t, s, r);
						if (d.startsWith("#")) return D(null, e, o);
						return S$1(d.replace(/\*/g, c), s, o);
					}
					break;
				}
			}
			return D(t, e, o);
		};
		C = (t) => typeof t == "object" ? t : t.startsWith("file://") ? new URL(t) : (0, import___vite_browser_external$37.pathToFileURL)(t);
		v$1 = (t) => typeof t == "object" || t.startsWith("file://") ? (0, import___vite_browser_external$37.fileURLToPath)(t) : t;
		typeof import___vite_browser_external$35.default.isBuiltin != "function" && (import___vite_browser_external$35.default.isBuiltin = (t) => (t.startsWith("node:") && (t = t.substring(5)), import___vite_browser_external$35.default.builtinModules.includes(t)));
		Ut = async (t) => (t = v$1(t), (0, import___vite_browser_external$36.resolve)(await (0, import___vite_browser_external$34.realpath)((0, import___vite_browser_external$36.dirname)(t)), (0, import___vite_browser_external$36.basename)(t)));
		S$1 = async (t, e = void 0, o = {}) => {
			if (typeof t == "string" && t.startsWith("file://") && (t = new URL(t)), typeof t == "object") {
				if (!await u(t)) throw l(String(t), String(e));
				let s = await (0, import___vite_browser_external$34.realpath)(v$1(t));
				return s !== (0, import___vite_browser_external$37.fileURLToPath)(t) ? (0, import___vite_browser_external$37.pathToFileURL)(s) : t;
			}
			let r = e ? C(await Ut(e)) : void 0;
			if ($$1(t)) {
				if (!r) throw J$1(t, e);
				if (!await u(new URL(t, r))) throw l(t, String(e));
				return (0, import___vite_browser_external$37.pathToFileURL)(await (0, import___vite_browser_external$34.realpath)(new URL(t, r)));
			}
			if ((0, import___vite_browser_external$36.isAbsolute)(t)) {
				if (!await u(t)) throw l(t, String(e));
				return (0, import___vite_browser_external$37.pathToFileURL)(await (0, import___vite_browser_external$34.realpath)(t));
			}
			if (import___vite_browser_external$35.default.isBuiltin(String(t))) return String(t);
			let i = v$1(e || (0, import___vite_browser_external$36.resolve)(await (0, import___vite_browser_external$34.realpath)(process.cwd()), "x")), a = {
				...o,
				originalParent: String(o.originalParent || i)
			};
			return t ? st(t, i, a) : D(t, i, a);
		};
		M$1 = (t, e = S$1) => {
			let o = /* @__PURE__ */ new Error("invalid import() specifier: " + t);
			return Error.captureStackTrace(o, e), o;
		};
		J$1 = (t, e, o = S$1) => {
			let r = Object.assign(/* @__PURE__ */ new Error("relative import without parentURL"), {
				url: t,
				parentURL: e
			});
			return Error.captureStackTrace(r, o), r;
		};
		N$1 = (t, e, o, r = S$1) => {
			let i = t === "." ? "No \"exports\" main defined" : `Package subpath '${t}' is not defined by "exports"`, a = Object.assign(/* @__PURE__ */ new Error(`${i} in ${e} imported from ${o}`), { code: "ERR_PACKAGE_PATH_NOT_EXPORTED" });
			return Error.captureStackTrace(a, r), a;
		};
		y$1 = (t, e, o = S$1) => {
			let r = Object.assign(/* @__PURE__ */ new Error(`Cannot find package '${t}' imported from ${e}`), { code: "ERR_MODULE_NOT_FOUND" });
			return Error.captureStackTrace(r, o), r;
		};
		l = (t, e, o = S$1) => {
			let r = Object.assign(/* @__PURE__ */ new Error(`Cannot find module '${t}' imported from ${e}`), { code: "ERR_MODULE_NOT_FOUND" });
			return Error.captureStackTrace(r, o), r;
		};
		x = (t, e, o, r = S$1) => {
			let i = Object.assign(/* @__PURE__ */ new Error(`Package import specifier "${t}" is not defined in package ${e} imported from ${o}`), { code: "ERR_PACKAGE_IMPORT_NOT_DEFINED" });
			return Error.captureStackTrace(i, r), i;
		};
		typeof import___vite_browser_external$31.default.isBuiltin != "function" && (import___vite_browser_external$31.default.isBuiltin = (t) => (t.startsWith("node:") && (t = t.substring(5)), import___vite_browser_external$31.default.builtinModules.includes(t)));
		Mt = (t) => (t = v$1(t), (0, import___vite_browser_external$32.resolve)((0, import___vite_browser_external$30.realpathSync)((0, import___vite_browser_external$32.dirname)(t)), (0, import___vite_browser_external$32.basename)(t)));
		G$1 = (t, e = void 0, o = {}) => {
			if (typeof t == "string" && t.startsWith("file://") && (t = new URL(t)), typeof t == "object") {
				if (!h$1(t)) throw l(String(t), String(e));
				let s = (0, import___vite_browser_external$30.realpathSync)(v$1(t));
				return s !== (0, import___vite_browser_external$33.fileURLToPath)(t) ? (0, import___vite_browser_external$33.pathToFileURL)(s) : t;
			}
			let r = e ? C(Mt(e)) : void 0;
			if ($$1(t)) {
				if (!r) throw J$1(t, e);
				if (!h$1(new URL(t, r))) throw l(t, String(e));
				return (0, import___vite_browser_external$33.pathToFileURL)((0, import___vite_browser_external$30.realpathSync)(new URL(t, r)));
			}
			if ((0, import___vite_browser_external$32.isAbsolute)(t)) {
				if (!h$1(t)) throw l(t, String(e));
				return (0, import___vite_browser_external$33.pathToFileURL)((0, import___vite_browser_external$30.realpathSync)(t));
			}
			if (import___vite_browser_external$31.default.isBuiltin(String(t))) return String(t);
			let i = v$1(e || (0, import___vite_browser_external$32.resolve)((0, import___vite_browser_external$30.realpathSync)(process.cwd()), "x")), a = {
				...o,
				originalParent: String(o.originalParent || i)
			};
			return t ? it(t, i, a) : T$1(t, i, a);
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/resolve-import@2.4.0/node_modules/resolve-import/dist/esm/is-windows.js
var isWindows;
function init_is_windows() {
	return (init_is_windows = __esmMin((() => {
		isWindows = typeof process === "object" && process && process.platform === "win32";
	})))();
}
// ../../common/temp/node_modules/.pnpm/resolve-import@2.4.0/node_modules/resolve-import/dist/esm/is-relative-require.js
var isRelativeRequire;
function init_is_relative_require() {
	return (init_is_relative_require = __esmMin((() => {
		init_is_windows();
		isRelativeRequire = (url) => /^\.\.?\//.test(url) || isWindows && /^\.\.?\\/.test(url);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/export-line.js
var exportIndex, exportLine;
function init_export_line() {
	return (init_export_line = __esmMin((() => {
		exportIndex = /* @__PURE__ */ new Map();
		exportLine = (k, mockSrc) => {
			if (k === "default") return `const defExp = ${mockSrc}.default
export default defExp
`;
			const kSrc = JSON.stringify(k);
			const i = exportIndex.get(mockSrc) || 0;
			exportIndex.set(mockSrc, i + 1);
			return `const exp${i} = ${mockSrc}[${kSrc}]
export { exp${i} as ${kSrc} }
`;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/munge-mocks.js
var import___vite_browser_external$27, import___vite_browser_external$28, import___vite_browser_external$29, mungeMocks;
function init_munge_mocks() {
	return (init_munge_mocks = __esmMin((() => {
		import___vite_browser_external$27 = require___vite_browser_external();
		import___vite_browser_external$28 = require___vite_browser_external();
		init_is_relative_require();
		import___vite_browser_external$29 = require___vite_browser_external();
		mungeMocks = (mocksInput, dir) => {
			const mocks = Object.create(null);
			for (const [k, v] of Object.entries(mocksInput)) {
				const m = v && typeof v === "object" && !Array.isArray(v) ? v : { default: v };
				if ((0, import___vite_browser_external$27.isBuiltin)(k)) {
					mocks[k] = m;
					/* c8 ignore start */
					if (k.startsWith("node:")) {
						/* c8 ignore stop */
						const bare = k.substring(5);
						if (!(bare in mocksInput)) mocks[bare] = m;
					} else {
						const prefixed = `node:${k}`;
						if (!(prefixed in mocksInput)) mocks[prefixed] = m;
					}
				} else if (/^(file:\/\/\/|https?:\/\/)/.test(k)) mocks[k] = m;
				else if (isRelativeRequire(k) || (0, import___vite_browser_external$28.isAbsolute)(k)) mocks[String((0, import___vite_browser_external$29.pathToFileURL)((0, import___vite_browser_external$28.resolve)(dir, k)))] = m;
				else mocks[k] = m;
			}
			return mocks;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/resolve-mock-entry-point.js
var resolveMockEntryPoint;
function init_resolve_mock_entry_point() {
	return (init_resolve_mock_entry_point = __esmMin((() => {
		init_resolve_import_sync_min();
		resolveMockEntryPoint = async (url, module, serviceKey, key, caller) => {
			let mockedModuleURL;
			if (module.startsWith("./") || module.startsWith("../")) mockedModuleURL = new URL(module, url);
			else {
				const res = G$1(module, url);
				/* c8 ignore start */
				if (typeof res === "string") {
					const er = /* @__PURE__ */ new TypeError("node builtins cannot be mock imported");
					Error.captureStackTrace(er, caller);
					throw er;
				}
				/* c8 ignore stop */
				mockedModuleURL = res;
			}
			mockedModuleURL.searchParams.set("tapmock", `${serviceKey}.${key}`);
			return String(mockedModuleURL);
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/service-key.js
var import___vite_browser_external$26, kServiceKey, g$3, serviceKey;
function init_service_key() {
	return (init_service_key = __esmMin((() => {
		import___vite_browser_external$26 = require___vite_browser_external();
		kServiceKey = Symbol.for("@tapjs/mock.ServiceKey");
		g$3 = globalThis;
		serviceKey = g$3[kServiceKey] = g$3[kServiceKey] ?? (0, import___vite_browser_external$26.randomBytes)(8).toString("hex");
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/mock-service.js
var import___vite_browser_external$23, import___vite_browser_external$24, import___vite_browser_external$25, hasOwnProperty, hasOwn, getKey$1, buildSrc, isMockServiceRequest, kInstances, g$2, instances, mockServiceCtorSymbol, MockService;
function init_mock_service() {
	return (init_mock_service = __esmMin((() => {
		init_esm$3();
		import___vite_browser_external$23 = require___vite_browser_external();
		import___vite_browser_external$24 = require___vite_browser_external();
		init_resolve_import_sync_min();
		init_is_relative_require();
		import___vite_browser_external$25 = require___vite_browser_external();
		init_export_line();
		init_munge_mocks();
		init_resolve_mock_entry_point();
		init_service_key();
		({hasOwnProperty} = Object.prototype);
		hasOwn = (o, k) => hasOwnProperty.call(o, k);
		getKey$1 = () => (0, import___vite_browser_external$23.randomBytes)(8).toString("hex");
		buildSrc = (m, url) => {
			const mock = m?.mocks?.[url];
			/* c8 ignore start */
			if (!mock) return;
			/* c8 ignore stop */
			const { key } = m;
			const keySrc = `__tapmock${serviceKey}$${key}`;
			const mockSrc = `global[${keySrc}].mocks[${JSON.stringify(url)}]`;
			const src = Object.keys(mock).map((k) => exportLine(k, mockSrc));
			if (!Object.keys(mock).includes("default")) src.push(`const defExp = ${mockSrc}
export default defExp\n`);
			return `const ${keySrc} = Symbol.for(${JSON.stringify(keySrc)})\n${src.join("\n")}`;
		};
		isMockServiceRequest = (m) => !!m && typeof m === "object" && (m.action === "resolve" && typeof m.parentURL === "string" || m.action === "load" && m.parentURL === void 0) && typeof m.url === "string" && typeof m.id === "string";
		kInstances = Symbol.for(`${serviceKey}.instances`);
		g$2 = globalThis;
		instances = g$2[kInstances] || /* @__PURE__ */ new Map();
		/* c8 ignore stop */
		g$2[kInstances] = instances;
		mockServiceCtorSymbol = Symbol("private");
		MockService = class MockService {
			static #port;
			key = getKey$1();
			module;
			mocks;
			caller;
			constructor(priv) {
				if (priv !== mockServiceCtorSymbol) throw new Error("create MockService with MockService.get()");
				instances.set(this.key, this);
			}
			/* c8 ignore start */
			static listen(port) {
				this.#port = port;
				port.on("message", (msg) => {
					if (!isMockServiceRequest(msg)) return;
					let r = void 0;
					try {
						r = this.handle(msg);
					} catch (e) {
						console.error(e);
					}
					const response = r === void 0 ? void 0 : r;
					const msr = {
						...msg,
						response
					};
					port.postMessage(msr);
				});
				port.unref();
			}
			/* c8 ignore stop */
			static handle(msg) {
				if (!isMockServiceRequest(msg)) return;
				return msg.action === "resolve" ? this.resolve(msg) : this.load(msg);
			}
			static resolve(req) {
				const { parentURL } = req;
				const [sk, k] = (new URL(parentURL).searchParams.get("tapmock") || "").split(".");
				if (sk !== serviceKey || !k) return;
				return this.get(k)?.resolve(req);
			}
			resolve({ url, parentURL }) {
				const resolvedURL = hasOwn(this.mocks, url) ? url : isRelativeRequire(url) ? String(new URL(url, parentURL)) : (0, import___vite_browser_external$24.isAbsolute)(url) ? String((0, import___vite_browser_external$25.pathToFileURL)(url)) : url;
				if (!hasOwn(this.mocks, resolvedURL)) {
					let mocker;
					try {
						mocker = G$1(url, parentURL);
					} catch {
						return;
					}
					/* c8 ignore start */
					if (typeof mocker !== "object") return;
					/* c8 ignore stop */
					mocker.searchParams.set("tapmock", `${serviceKey}.${this.key}`);
					return String(mocker);
				}
				const mockRes = new URL(`tapmock://${serviceKey}.${this.key}/`);
				mockRes.searchParams.set("url", resolvedURL);
				return String(mockRes);
			}
			static load(req) {
				const { url } = req;
				if (!url.startsWith(`tapmock://${serviceKey}.`)) return;
				/* c8 ignore stop */
				const [_, key] = new URL(url).host.split(".");
				/* c8 ignore start */
				if (!key) return;
				/* c8 ignore stop */
				return this.get(key)?.load(req);
			}
			load({ url }) {
				if (!url.startsWith("tapmock://")) return;
				const u = new URL(url);
				const key = u.host;
				const mockURL = u.searchParams.get("url");
				if (key !== `${serviceKey}.${this.key}` || !mockURL) return;
				return buildSrc(this, mockURL);
			}
			static create(module, mocks = {}, caller = MockService.create) {
				const ms = new MockService(mockServiceCtorSymbol);
				/* c8 ignore start */
				const needIgnoreTap = !getIgnoredPackages().includes("@tapjs");
				if (needIgnoreTap) addIgnoredPackage("@tapjs");
				const at = at$2(caller);
				if (needIgnoreTap) removeIgnoredPackage("@tapjs");
				const path = at?.absoluteFileName;
				if (!path) throw new Error("could not get current call site");
				this.#port?.postMessage({ start: true });
				/* c8 ignore stop */
				const dir = (0, import___vite_browser_external$24.dirname)(path);
				const url = (0, import___vite_browser_external$25.pathToFileURL)(path);
				const resolved = resolveMockEntryPoint(url, module, serviceKey, ms.key, caller);
				resolved.then((s) => ms.module = s);
				ms.mocks = mungeMocks(mocks, dir);
				ms.caller = {
					path,
					dir,
					url,
					at,
					stack: captureString(caller)
				};
				const sym = Symbol.for(`__tapmock${serviceKey}$${ms.key}`);
				const g = globalThis;
				return g[sym] = Object.assign(ms, { module: resolved });
			}
			unmock() {
				const sym = Symbol.for(`__tapmock${serviceKey}$${this.key}`);
				const g = globalThis;
				delete g[sym];
				instances.set(this.key, null);
				this.mocks = void 0;
			}
			static get(key) {
				const i = instances.get(key);
				if (i === void 0) throw new Error("mock service instance key not found");
				return i;
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+mock@4.4.10_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/mock/dist/esm/index.js
var import___vite_browser_external$22, TapMock, plugin$6;
function init_esm$19() {
	return (init_esm$19 = __esmMin((() => {
		init_esm$8();
		init_esm$3();
		import___vite_browser_external$22 = require___vite_browser_external();
		init_mock_require();
		init_mock_service();
		TapMock = class TapMock {
			#t;
			#didTeardown = false;
			#mocks = [];
			#allMock;
			static #refs = /* @__PURE__ */ new Map();
			constructor(t) {
				this.#t = t;
				TapMock.#refs.set(t, this);
				const p = t.parent && TapMock.#refs.get(t.parent);
				this.#allMock = Object.assign(Object.create(null), p ? p.#allMock : {});
			}
			/**
			* Convenience method to create a mock from an existing object by
			* overriding some (possibly deeply nested) methods or properties.
			*
			* Example:
			*
			* ```ts
			* import * as fs from 'node:fs'
			* const mockedThing = t.mockRequire('./module.js', t.createMock(
			*   { fs },
			*   { fs: { statSync: myMockedStatSync }}
			* )
			* ```
			*
			* This can also appear anywhere in the object hierarchy, which may
			* be more convenient in some cases:
			*
			* ```ts
			* import * as blah from '@long-name/blah-api'
			* const mockedThing = t.mockRequire('./module.js', {
			*   fs: t.createMock(fs, { statSync: myMockedStatSync }),
			*   child_process: t.createMock(child_process, { spawn: mockSpawn }),
			*   '@long-name/blah-api': t.createMock(blah, {
			*     some: {
			*       nested: {
			*         prop: true
			*       }
			*     }
			*   })
			* })
			* ```
			*
			* To *remove* a property, set it as undefined in the override.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			createMock(bases, overrides) {
				if (Array.isArray(overrides)) return overrides;
				const mockedObject = Object.fromEntries(Object.entries(bases).map(([k, v]) => {
					if (k in overrides) {
						const bobj = !!v && typeof v === "object";
						if (!!overrides[k] && typeof overrides[k] === "object" && bobj) return [k, this.createMock(v, overrides[k])];
						else return [k, overrides[k]];
					}
					return [k, v];
				}).concat(Object.entries(overrides).filter(([k]) => !Object.hasOwnProperty.call(bases, k))));
				if (Object.getPrototypeOf(bases) !== Object.prototype) Object.setPrototypeOf(mockedObject, Object.getPrototypeOf(bases));
				return mockedObject;
			}
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			/**
			* Deprecated alias for {@link @tapjs/mock!index.TapMock#mockRequire}
			*
			* Prints a warning to stderr the first time it used, otherwise
			* identical.
			*
			* @group Spies, Mocks, and Fixtures
			*
			* @deprecated
			*/
			mock(module, mocks = {}) {
				/* c8 ignore start */
				const { mock: m } = this.#bt();
				const at = at$2(m)?.toJSON() || "";
				/* c8 ignore stop */
				console.error("t.mock() is now t.mockRequire(). Please update your tests.", at);
				return mockRequire$1(module, mocks, m);
			}
			/**
			* Load the supplied module asynchronously using import(),
			* replacing any of the referenced modules with the mocks provided.
			*
			* Works with either ESM or CommonJS modules, but as with `import()` of
			* CommonJS modules, the `module.exports` value will be set as the
			* `default` property on the resolved object, making
			* {@link @tapjs/mock!index.TapMock#mockRequire} somewhat more intuitive in
			* those cases.
			*
			* For type info, cast using `as typeof import(...)` or use the type
			* parameter, as TypeScript lacks a way to infer imports dynamically.
			*
			* For example:
			*
			* ```ts
			* const myThing = await t.mockImport<
			*   typeof import('../my-thing.js')
			* >('../my-thing.js', {
			*   some: { tricky: 'mocks' },
			* })
			* ```
			*
			* Note: The terms "mock" and "import" are unfortunately very overloaded in
			* the testing space. This is **not** "mock all imports of this module". It's
			* "load this module, but with its imports mocked". The code of the target
			* module is run normally, but its dependencies are injected with the
			* supplied values, which is useful for triggering hard-to-reach error cases
			* and other situations.
			*
			* It is also useful for just loading a fresh copy of a module in your tests,
			* if for example your program behaves differently based on environment
			* variables or other system settings. For example:
			*
			* ```ts
			* t.test('windows behavior', async t => {
			*   t.intercept(process, 'platform', { value: 'win32' })
			*   const myThing = t.mockImport('../my-thing.js')
			*   t.equal(myThing.separator, '\\')
			* })
			* t.test('posix behavior', async t => {
			*   t.intercept(process, 'platform', { value: 'linux' })
			*   const myThing = t.mockImport('../my-thing.js')
			*   t.equal(myThing.separator, '/')
			* })
			* ```
			*
			* @group Spies, Mocks, and Fixtures
			*/
			async mockImport(module, mocks = {}) {
				if ((0, import___vite_browser_external$22.isBuiltin)(module)) {
					this.#t.t.currentAssert = this.#bt().mockImport;
					this.#t.t.fail("Node built-in modules cannot have their imports mocked");
					return {};
				}
				mocks = Object.assign({}, this.#allMock, mocks);
				if (!this.#didTeardown && this.#t.t.pluginLoaded(plugin$15)) {
					this.#didTeardown = true;
					this.#t.t.teardown(() => this.unmock());
				}
				const { mockImport } = this.#bt();
				const service = MockService.create(module, mocks, mockImport);
				this.#mocks.push(service);
				return Promise.resolve(service.module).then((s) => import(s));
			}
			/**
			* Load the supplied module synchronously using `require()`,
			* replacing any of the referenced modules with the mocks provided.
			*
			* Only works with CommonJS modules.
			*
			* For type info, cast using `as typeof import(...)` or use the type
			* parameter, as TypeScript lacks a way to infer imports dynamically.
			*
			* For example:
			*
			* ```ts
			* const myThing = t.mockRequire<
			*   typeof import('../my-thing.js')
			* >('../my-thing.js', {
			*   some: { tricky: 'mocks' },
			* })
			* ```
			*
			* @group Spies, Mocks, and Fixtures
			*/
			mockRequire(module, mocks = {}) {
				if ((0, import___vite_browser_external$22.isBuiltin)(module)) {
					this.#t.t.currentAssert = this.#bt().mockRequire;
					this.#t.t.fail("Node built-in modules cannot have their imports mocked");
					return {};
				}
				mocks = Object.assign({}, this.#allMock, mocks);
				const { mockRequire: mr } = this.#bt();
				return mockRequire$1(module, mocks, mr);
			}
			/**
			* Set some mocks that will be used for all subsequent
			* {@link @tapjs/mock!index.TapMock#mockImport} and
			* {@link @tapjs/mock!index.TapMock#mockRequire} calls made by this test.
			*
			* Mocks added with `mockAll` are overridden by any explicit mocks set in the
			* `t.mockRequire` or `t.mockImport` call.
			*
			* Repeated calls to `t.mockAll()` will *add* mocks to the set. If the same
			* name is used again, it will replace the previous value, not merge.
			*
			* If a key is set to `undefined` or `null`, then it will be removed from
			* the `mockAll` set.
			*
			* Reset by calling `t.mockAll(null)`
			*
			* Call with no args to return the current `mockAll` object.
			*/
			mockAll(mocks) {
				if (mocks === null) this.#allMock = Object.create(null);
				else if (mocks !== void 0) {
					this.#allMock = Object.assign(this.#allMock, mocks);
					for (const [k, v] of Object.entries(this.#allMock)) if (v === void 0 || v === null) delete this.#allMock[k];
				}
				return this.#allMock;
			}
			/**
			* Unwind the mocks and free up the memory at the end of the test.
			*
			* Called automatically if the `@tapjs/after` plugin is not disabled.
			*
			* @group Spies, Mocks, and Fixtures
			*/
			unmock() {
				for (const m of this.#mocks) m.unmock();
			}
		};
		plugin$6 = (t) => new TapMock(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/constants.js
var import___vite_browser_external$21, kCustomInspect, errors, errorCtorNames, serializer, v8Header, kV8HeaderLength, kSerializedSizeHeader;
function init_constants() {
	return (init_constants = __esmMin((() => {
		import___vite_browser_external$21 = require___vite_browser_external();
		kCustomInspect = Symbol.for("nodejs.util.inspect.custom");
		errors = {
			Error,
			TypeError,
			RangeError,
			URIError,
			SyntaxError,
			ReferenceError,
			EvalError
		};
		errorCtorNames = new Set(Object.keys(errors));
		serializer = new import___vite_browser_external$21.DefaultSerializer();
		serializer.writeHeader();
		v8Header = serializer.releaseBuffer();
		kV8HeaderLength = v8Header.length;
		kSerializedSizeHeader = 4 + kV8HeaderLength;
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/serialize.js
var import___vite_browser_external$19, import___vite_browser_external$20, getAllProps, isError, getCtors, getName, serializeError;
function init_serialize() {
	return (init_serialize = __esmMin((() => {
		init_constants();
		import___vite_browser_external$19 = require___vite_browser_external();
		import___vite_browser_external$20 = require___vite_browser_external();
		getAllProps = (obj, target = obj) => {
			const all = Object.create(null);
			if (obj === null) return all;
			Object.assign(all, getAllProps(Object.getPrototypeOf(obj), target));
			const keys = Object.getOwnPropertyNames(obj);
			for (const key of keys) {
				const desc = Object.getOwnPropertyDescriptor(obj, key);
				/* c8 ignore start */
				if (!desc) continue;
				/* c8 ignore stop */
				const getter = desc.get;
				if (getter) try {
					delete desc.get;
					delete desc.set;
					desc.value = getter.call(target);
				} catch {}
				if (key === "cause") {
					desc.value = serializeError(desc.value);
					all.cause = desc;
				} else if ("value" in desc && typeof desc.value !== "function" && typeof desc.value !== "symbol") all[key] = desc;
			}
			return all;
		};
		isError = (obj) => typeof obj === "object" && Object.prototype.toString.call(obj) === "[object Error]";
		getCtors = (obj) => {
			const ctors = [];
			for (let cur = obj; cur !== null; cur = Object.getPrototypeOf(cur)) {
				const value = Object.getOwnPropertyDescriptor(cur, "constructor")?.value;
				if (typeof value === "function") ctors.push(value);
			}
			return ctors;
		};
		getName = (f) => {
			const n = Object.getOwnPropertyDescriptor(f, "name")?.value;
			if (typeof n === "string") return n;
		};
		serializeError = (er) => {
			if (typeof er === "symbol") return Buffer.from(String.fromCharCode(3) + String(er), "utf8");
			try {
				if (isError(er)) {
					const ctors = getCtors(er);
					for (const c of ctors) {
						const name = getName(c);
						if (name && errorCtorNames.has(name)) {
							const serialized = (0, import___vite_browser_external$20.serialize)({
								constructor: name,
								properties: getAllProps(er)
							});
							return Buffer.concat([Buffer.from([0]), serialized]);
						}
					}
				}
			} catch {}
			/* c8 ignore stop */
			try {
				if (er !== null && er !== void 0 && kCustomInspect in er) return Buffer.from(String.fromCharCode(4) + (0, import___vite_browser_external$19.inspect)(er), "utf8");
			} catch {}
			try {
				const serialized = (0, import___vite_browser_external$20.serialize)(er);
				return Buffer.concat([Buffer.from([1]), serialized]);
			} catch {}
			return Buffer.from(String.fromCharCode(2) + (0, import___vite_browser_external$19.inspect)(er), "utf8");
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/deserialize.js
var import___vite_browser_external$18, deserializeError;
function init_deserialize() {
	return (init_deserialize = __esmMin((() => {
		import___vite_browser_external$18 = require___vite_browser_external();
		init_constants();
		deserializeError = (error) => {
			switch (error[0]) {
				case 0: {
					const { properties, constructor } = (0, import___vite_browser_external$18.deserialize)(error.subarray(1));
					const ctor = errors[constructor];
					if ("cause" in properties && "value" in properties.cause) properties.cause.value = deserializeError(properties.cause.value);
					return Object.create(ctor.prototype, properties);
				}
				case 1: return (0, import___vite_browser_external$18.deserialize)(error.subarray(1));
				case 2: return error.subarray(1).toString("utf8");
				case 3: return Symbol.for(error.subarray(8, error.length - 1).toString());
				case 4: {
					const s = error.subarray(1).toString();
					return Object.assign(Object.create(null), { [Symbol.for("nodejs.util.inspect.custom")]: () => s });
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/messages.js
var hasDetails, isMessageFail;
function init_messages() {
	return (init_messages = __esmMin((() => {
		hasDetails = (m) => !!m.data.details;
		isMessageFail = (m) => {
			return m.type === "test:fail" && hasDetails(m) && "error" in m.data.details;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/test-stream-serialize.js
var import___vite_browser_external$17, TestStreamSerialize;
function init_test_stream_serialize() {
	return (init_test_stream_serialize = __esmMin((() => {
		init_esm();
		import___vite_browser_external$17 = require___vite_browser_external();
		init_constants();
		init_messages();
		init_serialize();
		TestStreamSerialize = class extends Minipass {
			#serializer = new import___vite_browser_external$17.DefaultSerializer();
			constructor() {
				super();
				this.writable = false;
			}
			diagnostic(data) {
				this.#write({
					type: "test:diagnostic",
					data
				});
			}
			dequeue(data) {
				this.#write({
					type: "test:dequeue",
					data
				});
			}
			enqueue(data) {
				this.#write({
					type: "test:enqueue",
					data
				});
			}
			fail(data) {
				this.#write({
					type: "test:fail",
					data
				});
			}
			pass(data) {
				this.#write({
					type: "test:pass",
					data
				});
			}
			plan(data) {
				this.#write({
					type: "test:plan",
					data
				});
			}
			start(data) {
				this.#write({
					type: "test:start",
					data
				});
			}
			stderr(data) {
				this.#write({
					type: "test:stderr",
					data
				});
			}
			stdout(data) {
				this.#write({
					type: "test:stdout",
					data
				});
			}
			#write(item) {
				let originalError;
				if (isMessageFail(item) && item.data.details.error !== void 0) {
					originalError = item.data.details.error;
					Object.assign(item.data.details, { error: serializeError(originalError) });
				}
				this.#serializer.writeHeader();
				this.#serializer.writeRawBytes(Buffer.allocUnsafe(4));
				this.#serializer.writeHeader();
				this.#serializer.writeValue(item);
				if (originalError !== void 0) Object.assign(item.data.details, { error: originalError });
				const serializedMessage = this.#serializer.releaseBuffer();
				const serializedMessageLength = serializedMessage.length - kSerializedSizeHeader;
				serializedMessage.set([
					serializedMessageLength >> 24 & 255,
					serializedMessageLength >> 16 & 255,
					serializedMessageLength >> 8 & 255,
					serializedMessageLength & 255
				], kV8HeaderLength);
				super.write(serializedMessage);
			}
			write() {
				throw new Error("not directly writable, use message methods");
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/test-stream-deserialize.js
var import___vite_browser_external$16, TestStreamDeserialize, readSize;
function init_test_stream_deserialize() {
	return (init_test_stream_deserialize = __esmMin((() => {
		init_esm();
		import___vite_browser_external$16 = require___vite_browser_external();
		init_constants();
		init_deserialize();
		TestStreamDeserialize = class extends Minipass {
			#buffer;
			constructor() {
				super({ objectMode: true });
			}
			write(chunk, encoding, cb) {
				/* c8 ignore start */
				if (typeof encoding === "function") {
					cb = encoding;
					encoding = void 0;
				}
				if (encoding === "buffer") encoding = void 0;
				if (typeof chunk === "string") chunk = Buffer.from(chunk, encoding ?? "utf8");
				else if (!Buffer.isBuffer(chunk)) chunk = Buffer.from(chunk);
				/* c8 ignore stop */
				let buf = this.#buffer?.length ? Buffer.concat([this.#buffer, chunk]) : chunk;
				this.#buffer = void 0;
				while (buf.length >= kSerializedSizeHeader) {
					const size = readSize(buf, kV8HeaderLength);
					if (buf.length < size + kSerializedSizeHeader) break;
					const des = new import___vite_browser_external$16.DefaultDeserializer(buf.subarray(kSerializedSizeHeader, size + kSerializedSizeHeader));
					buf = buf.subarray(size + kSerializedSizeHeader);
					des.readHeader();
					const item = des.readValue();
					if (item?.data?.details?.error) item.data.details.error = deserializeError(item.data.details.error);
					super.write(item);
				}
				if (buf.length) this.#buffer = buf;
				/* c8 ignore start */
				if (cb) {
					if (this.flowing) cb();
					else this.once("drain", cb);
				}
				/* c8 ignore stop */
				return this.flowing;
			}
			end(chunk, encoding, cb) {
				/* c8 ignore start */
				const ret = chunk === void 0 || typeof chunk === "function" ? super.end(chunk) : typeof encoding === "function" ? super.end(chunk, encoding) : super.end(chunk, encoding, cb);
				/* c8 ignore stop */
				if (this.#buffer) this.emit("error", /* @__PURE__ */ new Error("deserialize ended mid-message"));
				return ret;
			}
		};
		readSize = (buf, offset) => {
			const a = buf[offset];
			const b = buf[offset + 1];
			const c = buf[offset + 2];
			const d = buf[offset + 3];
			/* c8 ignore start */
			if (a === void 0 || b === void 0 || c === void 0 || d === void 0) throw new Error("Invalid buffer, not long enough to readSize");
			/* c8 ignore stop */
			return a << 24 | b << 16 | c << 8 | d;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+error-serdes@4.3.2/node_modules/@tapjs/error-serdes/dist/esm/index.js
function init_esm$20() {
	return (init_esm$20 = __esmMin((() => {
		init_serialize();
		init_deserialize();
		init_test_stream_serialize();
		init_test_stream_deserialize();
		init_constants();
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/loc-from-callsite.js
var import___vite_browser_external$15, locFromCallSite;
function init_loc_from_callsite() {
	return (init_loc_from_callsite = __esmMin((() => {
		import___vite_browser_external$15 = require___vite_browser_external();
		locFromCallSite = (loc) => {
			const f = loc?.fileName ?? void 0;
			return {
				file: f !== void 0 ? (0, import___vite_browser_external$15.resolve)(f) : f,
				line: loc?.lineNumber ?? void 0,
				column: loc?.columnNumber ?? void 0
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/loc-from-at.js
var locFromAt;
function init_loc_from_at() {
	return (init_loc_from_at = __esmMin((() => {
		init_esm$3();
		init_loc_from_callsite();
		locFromAt = (fn) => locFromCallSite(at$2(fn));
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/comment.js
var import___vite_browser_external$14, commentMethod;
function init_comment() {
	return (init_comment = __esmMin((() => {
		import___vite_browser_external$14 = require___vite_browser_external();
		init_loc_from_at();
		commentMethod = (stream, diagsMap) => {
			return function comment(...args) {
				const message = (0, import___vite_browser_external$14.format)(...args);
				const diags = diagsMap.get(this);
				const m = {
					...locFromAt(comment),
					nesting: this.nestingLevel,
					message
				};
				if (diags) diags.push(m);
				else stream.diagnostic(m);
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-nested-location.js
var testNestedLocation;
function init_test_nested_location() {
	return (init_test_nested_location = __esmMin((() => {
		init_loc_from_callsite();
		testNestedLocation = (t) => ({
			...locFromCallSite(t.options.at),
			nesting: t.nestingLevel
		});
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/on-add.js
var onAddFn;
function init_on_add() {
	return (init_on_add = __esmMin((() => {
		init_test_nested_location();
		onAddFn = (comment, diagsMap, subsMap) => {
			const onAdd = (t) => {
				const tt = t;
				const subs = [];
				const diags = diagsMap.get(t) || [];
				subsMap.set(t, subs);
				diagsMap.set(t, diags);
				if (typeof tt.comment === "function") tt.comment = comment;
				else if (!tt.comment) t.parser.on("comment", (message) => {
					message = message.replace(/^#/, "").trim();
					diags.push({
						...testNestedLocation(t),
						message
					});
				});
				tt.on("subtestAdd", onAdd);
				if (t.parent) subsMap.get(t.parent)?.push(t);
			};
			return onAdd;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-message-data.js
var testMessageData;
function init_test_message_data() {
	return (init_test_message_data = __esmMin((() => {
		init_test_nested_location();
		testMessageData = (t) => {
			const { name } = t;
			return {
				name,
				...testNestedLocation(t)
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-point-message-data.js
var testPointMessageData;
function init_test_point_message_data() {
	return (init_test_point_message_data = __esmMin((() => {
		init_loc_from_callsite();
		testPointMessageData = (res, t) => ({
			name: res.name,
			nesting: t.nestingLevel + 1,
			...res.diag?.at ? locFromCallSite(res.diag.at) : locFromCallSite(t.options.at)
		});
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/pretty-diff.js
var theme, cols, prettyDiff;
function init_pretty_diff() {
	return (init_pretty_diff = __esmMin((() => {
		init_esm$30();
		theme = {
			end: "\x1B[39m\x1B[49m\x1B[m",
			green: "\x1B[48;2;58;117;0m\x1B[38;2;242;255;229m",
			red: "\x1B[48;2;172;62;163m\x1B[38;2;255;229;241m",
			ctx: "\x1B[48;2;34;34;34m\x1B[38;2;117;158;239m",
			white: "\x1B[48;2;51;51;51m\x1B[38;2;204;204;204m"
		};
		cols = Math.max(25, Math.min(proc$1?.stdout.columns || 75, 75));
		prettyDiff = (diff) => {
			if (!diff || typeof diff !== "string") return "";
			return diff.trimEnd().replace(/^.*$/gm, (s) => s.trimEnd().padEnd(cols)).replace(/^\-.+$/gm, (s) => theme.red + s + theme.end).replace(/^\+.+$/gm, (s) => theme.green + s + theme.end).replace(/^\@.+$/gm, (s) => theme.ctx + s + theme.end).replace(/^ .+$/gm, (s) => theme.white + s + theme.end);
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/result-to-error.js
var resultToError;
function init_result_to_error() {
	return (init_result_to_error = __esmMin((() => {
		init_esm$3();
		init_loc_from_callsite();
		init_pretty_diff();
		resultToError = (result, test) => {
			const { stack: diagStack, diff: rawDiff, source, passes: _, ...diag } = result.diag || {};
			const at = diag.at ?? test?.options.at;
			const lfa = !!at ? locFromCallSite(at) : void 0;
			const stack = diagStack || (lfa?.file ? `${lfa.file}:${lfa.line}:${lfa.column}` : void 0);
			delete diag.at;
			const diff = prettyDiff(rawDiff);
			if (diff) {
				delete diag.actual;
				delete diag.expected;
				delete diag.found;
				delete diag.wanted;
			} else if (result.diag) {
				if ("found" in diag) diag.actual = diag.found;
				if ("wanted" in diag) diag.expected = diag.wanted;
				delete diag.found;
				delete diag.wanted;
			}
			const name = (result.name || result.tapError || "unnamed test") + (diff ? "\n" + diff : "") + (source ? "\n| " + source.trimEnd().split("\n").join("\n| ") : "");
			return Object.assign(new Error(name), {
				...diag,
				stack: `Error: ${name}\n` + expandStack(stack).trimEnd()
			});
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-point-results.js
var testPointResults;
function init_test_point_results() {
	return (init_test_point_results = __esmMin((() => {
		init_esm$3();
		init_loc_from_callsite();
		init_result_to_error();
		testPointResults = (res, t, testNumber) => {
			const p = {
				name: res.name,
				testNumber,
				...res.diag?.at ? locFromCallSite(res.diag.at) : locFromCallSite(t.options.at),
				nesting: t.nestingLevel + 1,
				details: { duration_ms: res.time ?? 0 }
			};
			if (res.skip) p.skip = res.skip;
			if (res.todo) p.todo = res.todo;
			if (res.ok || res.skip || res.todo) return p;
			const fe = resultToError(res);
			return {
				...p,
				details: {
					...p.details,
					error: Object.assign(new Error(fe.message), {
						cause: fe,
						code: "ERR_TEST_FAILURE",
						failureType: "testCodeFailure",
						stack: expandStack(res.diag?.stack ?? t.options.stack).trimEnd()
					})
				}
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-results.js
var testResults;
function init_test_results() {
	return (init_test_results = __esmMin((() => {
		init_esm$3();
		init_result_to_error();
		init_test_message_data();
		testResults = (t, count, testNumber) => {
			if (!t.parent) return;
			const results = t.results;
			/* c8 ignore start */
			if (!results) throw new Error("printing messages before results available");
			/* c8 ignore stop */
			const suite = count > 0;
			const p = {
				...testMessageData(t),
				details: { duration_ms: t.time },
				testNumber
			};
			const skip = results.plan.skipAll ? results.plan.skipReason || true : t.options.skip;
			if (skip) p.skip = skip;
			const todo = t.options.todo;
			if (todo) p.todo = todo;
			if (suite) p.details.type = "suite";
			if (results.ok) return p;
			if (suite) {
				const nf = results.failures.length;
				const m = `${nf} subtest${nf === 1 ? "" : "s"} failed`;
				return {
					...p,
					details: {
						...p.details,
						error: Object.assign(new Error(m), {
							code: "ERR_TEST_FAILURE",
							failureType: "subtestsFailed",
							cause: m,
							/* c8 ignore start */
							failures: results.failures.map((f) => f.name || f.tapError),
							stack: t.options.stack ? expandStack(t.options.stack) : void 0
						})
					}
				};
			}
			const fe = resultToError(t.lists.fail[0] ?? results.failures[0] ?? {
				ok: false,
				name: "Unknown test failure",
				diag: {}
			}, t);
			return {
				...p,
				details: {
					...p.details,
					error: Object.assign(new Error(fe.message), {
						cause: fe,
						code: "ERR_TEST_FAILURE",
						failureType: "testCodeFailure",
						/* c8 ignore start */
						failures: results.failures.map((f) => f.name || f.tapError),
						/* c8 ignore stop */
						stack: expandStack(t.options.stack).trimEnd()
					})
				}
			};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/print-messages.js
var isPass, isFail, printMessagesFn;
function init_print_messages() {
	return (init_print_messages = __esmMin((() => {
		init_test_message_data();
		init_test_nested_location();
		init_test_point_message_data();
		init_test_point_results();
		init_test_results();
		isPass = (pf) => !!pf?.details && !pf.details.error;
		isFail = (pf) => !!pf?.details.error;
		printMessagesFn = (tap, stream, subsMap, diagsMap) => {
			const printMessages = (t, testNumber = 0) => {
				const subs = subsMap.get(t);
				if (t.parent) {
					stream.dequeue(testMessageData(t));
					stream.start(testMessageData(t));
				}
				let count = 0;
				const results = t.results;
				/* c8 ignore start */
				if (!results) throw new Error("printing results before test completion");
				/* c8 ignore stop */
				for (const type of [
					"passes",
					"skips",
					"todos",
					"failures"
				]) for (const res of results[type] ?? []) {
					if (res.closingTestPoint) continue;
					stream.enqueue(testPointMessageData(res, t));
					stream.dequeue(testPointMessageData(res, t));
					stream.start(testPointMessageData(res, t));
					const passFail = testPointResults(res, t, ++count);
					if (isPass(passFail)) stream.pass(passFail);
					else stream.fail(passFail);
				}
				if (subs) {
					for (const t of subs) stream.enqueue(testMessageData(t));
					for (const t of subs) printMessages(t, ++count);
				}
				if (count && t !== tap) stream.plan({
					...testNestedLocation(t),
					count
				});
				const passFail = testResults(t, count, testNumber);
				if (isPass(passFail)) stream.pass(passFail);
				else if (isFail(passFail)) stream.fail(passFail);
				/* c8 ignore start */
				const diags = diagsMap.get(t) || [];
				/* c8 ignore stop */
				for (const d of diags) stream.diagnostic(d);
			};
			return printMessages;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/stdio.js
var serializeStdio;
function init_stdio() {
	return (init_stdio = __esmMin((() => {
		init_loc_from_at();
		serializeStdio = (stream, process, which) => {
			const write = (m) => {
				const message = String(m);
				stream[which]({
					...locFromAt(write),
					message
				});
			};
			const orig = process[which];
			Object.defineProperty(process, which, {
				configurable: true,
				enumerable: true,
				writable: true,
				value: Object.defineProperties(Object.create(orig), { write: { value: write } })
			});
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/test-map.js
var kSerializationKey, getKey, TestMap;
function init_test_map() {
	return (init_test_map = __esmMin((() => {
		kSerializationKey = Symbol.for("@tapjs/node-serialize.key");
		getKey = (t) => {
			const k = t[kSerializationKey];
			if (k) return k;
			const n = String(Math.random());
			Object.defineProperty(t, kSerializationKey, {
				value: n,
				writable: false,
				configurable: true,
				enumerable: false
			});
			return n;
		};
		TestMap = class extends Map {
			constructor(items) {
				super();
				if (items) for (const [t, v] of items) this.set(t, v);
			}
			get(t) {
				return super.get(getKey(t));
			}
			has(t) {
				return super.has(getKey(t));
			}
			set(t, v) {
				return super.set(getKey(t), v);
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/serialize.js
var import___vite_browser_external$13, stdout$1, serialize;
function init_serialize$1() {
	return (init_serialize$1 = __esmMin((() => {
		init_esm$20();
		init_esm$30();
		import___vite_browser_external$13 = require___vite_browser_external();
		init_comment();
		init_on_add();
		init_print_messages();
		init_stdio();
		init_test_map();
		if (!proc$1) throw new Error("Cannot serialize TAP stream, no process object");
		({stdout: stdout$1} = proc$1);
		serialize = (tap) => {
			if (tap.registered) throw new Error("Cannot serialize TAP stream, already registered");
			tap.register?.();
			tap.options.passes = true;
			const subsMap = new TestMap();
			const diagsMap = new TestMap([[tap, []]]);
			const stream = new TestStreamSerialize();
			/* c8 ignore start */
			if ({}.TAP_SERIALIZE_DEBUG === "1") stream.pipe(new TestStreamDeserialize()).on("data", (c) => stdout$1.write((0, import___vite_browser_external$13.inspect)(JSON.parse(JSON.stringify(c)), {
				colors: true,
				depth: Infinity
			}) + "\n"));
			else
 /* c8 ignore stop */
			stream.pipe(stdout$1);
			const comment = commentMethod(stream, diagsMap);
			/* c8 ignore start */
			if (!proc$1) throw new Error("Cannot serialize TAP stream, no process object");
			/* c8 ignore stop */
			if ({}.TAP_SERIALIZE_DEBUG !== "1") {
				serializeStdio(stream, proc$1, "stderr");
				serializeStdio(stream, proc$1, "stdout");
			}
			const onAdd = onAddFn(comment, diagsMap, subsMap);
			const printMessages = printMessagesFn(tap, stream, subsMap, diagsMap);
			onAdd(tap);
			tap.on("complete", () => {
				printMessages(tap);
				stream.end();
			});
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+node-serialize@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/node-serialize/dist/esm/index.js
var serialized, plugin$5;
function init_esm$21() {
	return (init_esm$21 = __esmMin((() => {
		init_esm$30();
		init_serialize$1();
		serialized = false;
		plugin$5 = (t) => {
			if (t.name === "TAP" && !t.parent && env.NODE_TEST_CONTEXT === "child-v8" && !serialized) {
				serialized = true;
				env.NODE_TEST_CONTEXT = "child";
				serialize(t);
			}
			return {};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+snapshot@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-do_fbc1027a21f0b6e90b6316032394ce06/node_modules/@tapjs/snapshot/dist/esm/clean-cwd.js
var import___vite_browser_external$12, esc, cwdURL, cwdPosix, cwdLcase, cwdPosixLcase, cwds, reSpecial, escapeRegex, cleanCWD;
function init_clean_cwd() {
	return (init_clean_cwd = __esmMin((() => {
		init_esm$30();
		import___vite_browser_external$12 = require___vite_browser_external();
		esc = (s) => {
			const j = JSON.stringify(s);
			return j.substring(1, j.length - 1);
		};
		cwdURL = String((0, import___vite_browser_external$12.pathToFileURL)(cwd)).substring(7);
		cwdPosix = cwd.replace(/\\/g, "/");
		cwdLcase = cwd.toLowerCase();
		cwdPosixLcase = cwdPosix.toLowerCase();
		cwds = /* @__PURE__ */ new Set([
			cwdURL,
			cwd,
			cwdPosix,
			cwdLcase,
			cwdPosixLcase
		]);
		for (const c of [...cwds]) {
			cwds.add(esc(c));
			cwds.add(esc(esc(c)));
			cwds.add(esc(esc(esc(c))));
			cwds.add(esc(esc(esc(esc(c)))));
		}
		reSpecial = /[/\-\\^$*+?.()|[\]{}]/g;
		escapeRegex = (s) => s.replace(reSpecial, "\\$&");
		cleanCWD = (snap) => {
			const tag = "{CWD}";
			for (const c of cwds) {
				const r = new RegExp(escapeRegex(c), "gi");
				snap = snap.replace(r, tag);
			}
			return snap;
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+snapshot@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-do_fbc1027a21f0b6e90b6316032394ce06/node_modules/@tapjs/snapshot/dist/esm/require.js
var import___vite_browser_external$11, req;
function init_require() {
	return (init_require = __esmMin((() => {
		import___vite_browser_external$11 = require___vite_browser_external();
		req = (0, import___vite_browser_external$11.createRequire)(import.meta.url);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+snapshot@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-do_fbc1027a21f0b6e90b6316032394ce06/node_modules/@tapjs/snapshot/dist/esm/provider.js
var import___vite_browser_external$9, import___vite_browser_external$10, envMsg, snapshotHeading, snapshotExport, snapshotData, escape, SnapshotProviderDefault;
function init_provider() {
	return (init_provider = __esmMin((() => {
		import___vite_browser_external$9 = require___vite_browser_external();
		import___vite_browser_external$10 = require___vite_browser_external();
		init_require();
		envMsg = `
Run with TAP_SNAPSHOT=1 in the environment to create snapshots`;
		snapshotHeading = `/* IMPORTANT
 * This snapshot file is auto-generated, but designed for humans.
 * It should be checked into source control and tracked carefully.
 * Re-generate by setting TAP_SNAPSHOT=1 and running tests.
 * Make sure to inspect the output below.  Do not ignore changes!
 */
'use strict'`;
		snapshotExport = (k, v) => `exports[\`${escape(k)}\`] = \`\n${escape(v)}\n\`\n`;
		snapshotData = (data) => `${snapshotHeading}
${Object.entries(data).sort(([a], [b]) => a.localeCompare(b, "en")).map(([k, v]) => snapshotExport(k, v)).join("\n")}`;
		escape = (s) => s.replace(/\\/g, "\\\\").replace(/\`/g, "\\`").replace(/\$\{/g, "\\${");
		SnapshotProviderDefault = class {
			#indexes = /* @__PURE__ */ new Map();
			#snapshot;
			file;
			constructor(file) {
				this.file = file;
			}
			read(msg) {
				if (!this.#snapshot) this.#load();
				const index = this.#indexes.get(msg) || 1;
				const entry = msg + " " + index;
				const s = this.#snapshot?.[entry];
				if (s === void 0) throw new Error(`Snapshot entry not found: "${msg}"${envMsg}`);
				this.#indexes.set(msg, index + 1);
				return s.replace(/^\n|\n$/g, "");
			}
			snap(data, msg) {
				const index = this.#indexes.get(msg) || 1;
				this.#indexes.set(msg, index + 1);
				this.#snapshot = this.#snapshot || {};
				this.#snapshot[msg + " " + index] = data;
			}
			save() {
				if (!this.#snapshot) {
					try {
						(0, import___vite_browser_external$9.unlinkSync)(this.file);
					} catch (err) {
						const er = err;
						if (er.code !== "ENOENT") throw er;
					}
					return;
				}
				(0, import___vite_browser_external$9.mkdirSync)((0, import___vite_browser_external$10.dirname)(this.file), { recursive: true });
				(0, import___vite_browser_external$9.writeFileSync)(this.file, snapshotData(this.#snapshot));
			}
			#load() {
				try {
					if (!(0, import___vite_browser_external$9.statSync)(this.file).isFile()) throw "not a file";
					this.#snapshot = req(this.file);
				} catch (er) {
					throw new Error(`Snapshot file not found: ${this.file}${envMsg}`);
				}
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+snapshot@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-do_fbc1027a21f0b6e90b6316032394ce06/node_modules/@tapjs/snapshot/dist/esm/index.js
var import___vite_browser_external$7, import___vite_browser_external$8, defaultFormatSnapshot, plugin$4, SnapshotPlugin;
function init_esm$22() {
	return (init_esm$22 = __esmMin((() => {
		init_esm$30();
		init_esm$5();
		import___vite_browser_external$7 = require___vite_browser_external();
		init_esm$4();
		init_mjs$1();
		import___vite_browser_external$8 = require___vite_browser_external();
		init_clean_cwd();
		init_provider();
		defaultFormatSnapshot = (co = {}) => (obj) => format$5(obj, {
			sort: true,
			...co
		});
		plugin$4 = (t, opts = {}) => new SnapshotPlugin(t, opts);
		SnapshotPlugin = class SnapshotPlugin {
			static #refs = /* @__PURE__ */ new Map();
			#t;
			#provider;
			#cleanSnapshot;
			#formatSnapshot;
			#snapshot;
			writeSnapshot = false;
			#compareOptions;
			constructor(t, opts) {
				SnapshotPlugin.#refs.set(t, this);
				this.#compareOptions = opts.compareOptions || {};
				this.#t = t;
				const snapshotFile = SnapshotPlugin.#getFilename(t, opts);
				if (typeof opts.cleanSnapshot === "function") this.#cleanSnapshot = opts.cleanSnapshot;
				if (typeof opts.formatSnapshot === "function") this.#formatSnapshot = opts.formatSnapshot;
				const p = t.parent && SnapshotPlugin.#refs.get(t.parent);
				const pp = p && p.#provider;
				const pf = p && p.snapshotFile;
				this.#provider = opts.snapshotProvider || pp || SnapshotProviderDefault;
				if (typeof opts.writeSnapshot === "boolean") this.writeSnapshot = opts.writeSnapshot;
				else if (p) this.writeSnapshot = p.writeSnapshot;
				else this.writeSnapshot = env.TAP_SNAPSHOT === "1" || env.npm_lifecycle_event === "snap" || env.npm_lifecycle_event === "snapshot";
				if (p && this.#provider === pp && snapshotFile === pf) this.#snapshot = p.#snapshot;
				else this.#snapshot = this.#newSnapshot(snapshotFile);
			}
			#newSnapshot(f) {
				const snapshot = new this.#provider(f);
				if (this.writeSnapshot) {
					const onEOF = this.#t.onEOF;
					this.#t.onEOF = () => {
						onEOF.call(this.#t);
						return snapshot.save();
					};
				}
				return snapshot;
			}
			/**
			* Options that will be used when formatting snapshots and diffing/comparing
			* objects using any assertion methods.
			*/
			get compareOptions() {
				return this.#compareOptions;
			}
			set compareOptions(cmt) {
				this.#compareOptions = cmt;
				this.#t.options.compareOptions = cmt;
			}
			/**
			* Method that will be called on snapshot strings. This can be used
			* to remove transient run-specific data from snapshots using simple
			* string transforms.
			*/
			get cleanSnapshot() {
				return this.#cleanSnapshot;
			}
			set cleanSnapshot(clean) {
				this.#cleanSnapshot = clean;
				this.#t.options.cleanSnapshot = clean;
			}
			/**
			* Function that turns an object into a snapshot string.
			*
			* By default {@link tcompare!format} is used. If a string is returned,
			* then that string is the snapshot string. If any other type is returned,
			* then the returned value will be formatted using {@link tcompare!format}.
			*/
			get formatSnapshot() {
				return this.#formatSnapshot;
			}
			set formatSnapshot(format) {
				format ??= defaultFormatSnapshot(this.#compareOptions);
				this.#formatSnapshot = format;
				this.#t.options.formatSnapshot = format;
			}
			/**
			* The file where snapshots will be written to and read from
			*/
			get snapshotFile() {
				return this.#snapshot.file;
			}
			set snapshotFile(f) {
				const p = this.#t.parent && SnapshotPlugin.#refs.get(this.#t.parent);
				if (f instanceof URL || f.startsWith("file://")) f = (0, import___vite_browser_external$8.fileURLToPath)(f);
				if (p && this.#snapshot === p.#snapshot) this.#snapshot = this.#newSnapshot(f);
				else this.#snapshot.file = f;
			}
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			/**
			* In `--snapshot` mode, takes a snapshot of the object provided, and writes
			* to the snapshot file.
			*
			* Otherwise, reads the snapshot file, and verifies that a snapshot of the
			* object provided matches the stored snapshot.
			*
			* @group Assertion Methods
			*/
			matchSnapshot(found, ...[msg, extra]) {
				this.#t.currentAssert = this.#bt().matchSnapshot;
				const me = normalizeMessageExtra("must match snapshot", [msg, extra]);
				const m = this.#t.fullname + " > " + me[0];
				if (typeof found !== "string") {
					if (!this.#formatSnapshot) for (let p = this.#t.parent; p && p.t.pluginLoaded(plugin$4); p = p.parent) {
						const fs = p.t.formatSnapshot;
						if (fs) {
							this.#formatSnapshot = fs;
							break;
						}
					}
					found = (this.#formatSnapshot || defaultFormatSnapshot(this.#compareOptions))(found);
					if (typeof found !== "string") found = defaultFormatSnapshot(this.#compareOptions)(found);
				}
				if (!this.#cleanSnapshot) for (let p = this.#t.parent; p && p.t.pluginLoaded(plugin$4); p = p.parent) {
					const cs = p.t.cleanSnapshot;
					if (cs) this.#cleanSnapshot = cs;
				}
				if (this.#cleanSnapshot) found = this.#cleanSnapshot(found);
				if (found.includes("\r\n")) found = defaultFormatSnapshot({
					...this.compareOptions,
					bufferChunkSize: 16
				})(Buffer.from(found));
				if ({}.TAP_SNAPSHOT_CLEAN_CWD !== "0") found = cleanCWD(found);
				if (this.writeSnapshot) {
					this.#snapshot.snap(found, m);
					return this.#t.pass(...me);
				}
				const wanted = this.#snapshot.read(m);
				if (found === wanted) return this.#t.pass(...me);
				const { diff } = strict(found, wanted, this.#compareOptions);
				Object.assign(me[1], {
					found,
					wanted,
					diff,
					compare: "==="
				});
				return this.#t.fail(...me);
			}
			/**
			* Resolve a promise, and verify that the resulting value matches the
			* snapshot.
			*
			* @group Assertion Methods
			*/
			async resolveMatchSnapshot(fnOrPromise, ...[msg, extra]) {
				const me = normalizeMessageExtra("promise must resolve to match snapshot", [msg, extra]);
				let p;
				try {
					p = typeof fnOrPromise === "function" ? fnOrPromise() : fnOrPromise;
				} catch (er) {
					p = Promise.reject(er);
				}
				if (!isPromise(p)) return this.#t.fail("no promise or async function provided to t.resolveMatchSnapshot");
				const d = new Deferred();
				this.#t.waitOn(d.promise);
				this.#t.currentAssert = this.#bt().resolveMatchSnapshot;
				try {
					d.resolve(this.matchSnapshot(await p, ...me));
				} catch (er) {
					d.resolve(this.#t.fail(...me));
				}
				return d.promise;
			}
			static #getFilename(t, opts) {
				if (opts.snapshotFile) return opts.snapshotFile;
				const p = t.parent && SnapshotPlugin.#refs.get(t.parent);
				if (p) return p.snapshotFile;
				const main = mainScript();
				const args = argvRelative.slice(2);
				const head = (0, import___vite_browser_external$7.relative)(cwd, (0, import___vite_browser_external$7.resolve)(main));
				const tail = args.length === 0 ? "" : "-" + args.join(" ").replace(/[^a-zA-Z0-9\._\-]/g, "-");
				return (0, import___vite_browser_external$7.resolve)(cwd, "tap-snapshots", head + tail + ".test.cjs");
			}
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+spawn@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/spawn/dist/esm/index.js
var SpawnPlugin, plugin$3;
function init_esm$23() {
	return (init_esm$23 = __esmMin((() => {
		init_esm$30();
		SpawnPlugin = class {
			#t;
			constructor(t) {
				this.#t = t;
			}
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			spawn(cmd, args, options, name) {
				if (typeof args === "string") args = [args];
				if (typeof options === "string") {
					name = options;
					options = {};
				}
				if (typeof args === "object" && !Array.isArray(args)) {
					options = args;
					args = [];
				}
				options = options || {};
				if (options.name === void 0 && name !== void 0) options.name = name;
				options.command = cmd;
				options.args = args !== void 0 ? args : [];
				return this.#t.sub(Spawn, options, this.#bt().spawn);
			}
		};
		plugin$3 = (t) => new SpawnPlugin(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+stdin@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/stdin/dist/esm/index.js
var stdinCB, StdinPlugin, plugin$2;
function init_esm$24() {
	return (init_esm$24 = __esmMin((() => {
		init_esm$30();
		stdinCB = () => {
			throw new Error("this should not be called");
		};
		StdinPlugin = class {
			#t;
			constructor(t) {
				this.#t = t;
			}
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			stdin(name, extra) {
				if (name && typeof name === "object") {
					extra = name;
					name = void 0;
				}
				name ??= "/dev/stdin";
				extra ??= {};
				return this.#t.sub(Stdin, parseTestArgs(name, extra, stdinCB), this.#bt().stdin);
			}
		};
		plugin$2 = (t) => new StdinPlugin(t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+typescript@3.5.12_@swc+core@1.15.21_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+n_bbbfa15b1c9dfd91861130c510953b6e/node_modules/@tapjs/typescript/dist/esm/index.js
var import___vite_browser_external$5, import___vite_browser_external$6, fileExists, didSet, nv, plugin$1;
function init_esm$25() {
	return (init_esm$25 = __esmMin((() => {
		init_esm$30();
		import___vite_browser_external$5 = require___vite_browser_external();
		import___vite_browser_external$6 = require___vite_browser_external();
		fileExists = (path) => {
			try {
				return (0, import___vite_browser_external$5.statSync)(path).isFile();
			} catch {
				return false;
			}
		};
		didSet = false;
		nv = parseInt(process.versions.node, 10);
		plugin$1 = () => {
			if (didSet) return {};
			didSet = true;
			if (nv < 22) env.TAP_TYPE_STRIP_ONLY = "0";
			if (env.TAP_TYPE_STRIP_ONLY === "1") {
				const nw = nv <= 23 || nv >= 26 ? "--no-warnings " : "";
				env.NODE_OPTIONS = `${env.NODE_OPTIONS ?? ""} ${nw}${nv === 22 ? "--experimental-strip-types" : ""}`.trim();
				return {};
			}
			/* v8 ignore start */
			if (nv >= 26) env.NODE_OPTIONS = `${env.NODE_OPTIONS ?? ""} --no-warnings`.trim();
			/* v8 ignore stop */
			if (env.TAP_TYPECHECK === "1") env.TS_NODE_TRANSPILE_ONLY = "0";
			else env.TS_NODE_TRANSPILE_ONLY = "1";
			if (env.TAP_CWD && !env.TAP_TSCONFIG) {
				for (const tsconfig of [
					"tsconfig.tap.json",
					"tsconfig.test.json",
					"tsconfig.spec.json",
					"tsconfig.json"
				]) if (fileExists((0, import___vite_browser_external$6.resolve)(env.TAP_CWD, tsconfig))) {
					env.TAP_TSCONFIG = tsconfig;
					break;
				}
			}
			if (env.TAP_TSCONFIG && env.TAP_CWD) env.TS_NODE_PROJECT = (0, import___vite_browser_external$6.resolve)(env.TAP_CWD, env.TAP_TSCONFIG);
			return {};
		};
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+worker@4.3.12_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_/node_modules/@tapjs/worker/dist/esm/index.js
var import___vite_browser_external$4, WorkerPlugin, plugin;
function init_esm$26() {
	return (init_esm$26 = __esmMin((() => {
		init_esm$30();
		import___vite_browser_external$4 = require___vite_browser_external();
		WorkerPlugin = class {
			#t;
			#workerData;
			#builtTest;
			#bt() {
				return this.#builtTest ??= this.#t.t;
			}
			/**
			* True if in the main thread. False when running in a worker thread
			* spawned by {@link @tapjs/worker!WorkerPlugin#worker | t.worker}
			*
			* @group Test Reflection
			*/
			isMainThread;
			constructor(t) {
				this.#t = t;
				this.isMainThread = import___vite_browser_external$4.isMainThread;
				/* c8 ignore start */
				if (!import___vite_browser_external$4.isMainThread) this.#workerData = import___vite_browser_external$4.workerData;
				/* c8 ignore stop */
			}
			/**
			* In the worker thread, the worker data that was provided to the
			* {@link @tapjs/worker!WorkerPlugin#worker | t.worker} method.
			*
			* In the main thread, this field is `undefined`.
			*/
			get workerData() {
				return this.#workerData;
			}
			worker(filename, options, name) {
				if (typeof options === "string") {
					name = options;
					options = {};
				}
				options = options || {};
				if (options.name === void 0 && name !== void 0) options.name = name;
				options.filename = filename;
				return this.#t.sub(Worker, options, this.#bt().worker);
			}
		};
		plugin = (t) => new WorkerPlugin(t);
	})))();
}
var $, A, I, O, d, T, p, G;
function init_index_min$1() {
	return (init_index_min$1 = __esmMin((() => {
		$ = ({ onlyFirst: F = !1 } = {}) => {
			return new RegExp("(?:\\u001B\\][\\s\\S]*?(?:\\u0007|\\u001B\\u005C|\\u009C))|[\\u001B\\u009B][[\\]()#;?]*(?:\\d{1,4}(?:[;:]\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]", F ? void 0 : "g");
		};
		$();
		A = {
			modifier: {
				reset: [0, 0],
				bold: [1, 22],
				dim: [2, 22],
				italic: [3, 23],
				underline: [4, 24],
				overline: [53, 55],
				inverse: [7, 27],
				hidden: [8, 28],
				strikethrough: [9, 29]
			},
			color: {
				black: [30, 39],
				red: [31, 39],
				green: [32, 39],
				yellow: [33, 39],
				blue: [34, 39],
				magenta: [35, 39],
				cyan: [36, 39],
				white: [37, 39],
				blackBright: [90, 39],
				gray: [90, 39],
				grey: [90, 39],
				redBright: [91, 39],
				greenBright: [92, 39],
				yellowBright: [93, 39],
				blueBright: [94, 39],
				magentaBright: [95, 39],
				cyanBright: [96, 39],
				whiteBright: [97, 39]
			},
			bgColor: {
				bgBlack: [40, 49],
				bgRed: [41, 49],
				bgGreen: [42, 49],
				bgYellow: [43, 49],
				bgBlue: [44, 49],
				bgMagenta: [45, 49],
				bgCyan: [46, 49],
				bgWhite: [47, 49],
				bgBlackBright: [100, 49],
				bgGray: [100, 49],
				bgGrey: [100, 49],
				bgRedBright: [101, 49],
				bgGreenBright: [102, 49],
				bgYellowBright: [103, 49],
				bgBlueBright: [104, 49],
				bgMagentaBright: [105, 49],
				bgCyanBright: [106, 49],
				bgWhiteBright: [107, 49]
			}
		};
		Object.keys(A.modifier);
		I = Object.keys(A.color);
		O = Object.keys(A.bgColor);
		[...I, ...O];
		d = class {};
		T = /* @__PURE__ */ new Map();
		p = (F) => Object.fromEntries(Object.entries(F).map(([u, [C, D]]) => (T.set(C, D), [u, d.prototype[u] = {
			open: `\x1B[${C}m`,
			close: `\x1B[${D}m`
		}])));
		new class extends d {
			codes = T;
			modifier = p(A.modifier);
			color = {
				...p(A.color),
				close: "\x1B[39m",
				ansi: (F) => `\x1B[${F}m`,
				ansi256: (F) => `\x1B[38;5;${F}m`,
				ansi16m: (F, u, C) => `\x1B[38;2;${F};${u};${C}m`
			};
			bgColor = {
				...p(A.bgColor),
				close: "\x1B[49m",
				ansi: (F) => `\x1B[${F + 10}m`,
				ansi256: (F) => `\x1B[48;5;${F}m`,
				ansi16m: (F, u, C) => `\x1B[48;2;${F};${u};${C}m`
			};
			rgbToAnsi256(F, u, C) {
				return F === u && u === C ? F < 8 ? 16 : F > 248 ? 231 : Math.round((F - 8) / 247 * 24) + 232 : 16 + 36 * Math.round(F / 255 * 5) + 6 * Math.round(u / 255 * 5) + Math.round(C / 255 * 5);
			}
			hexToRgb(F) {
				let u = /[a-f\d]{6}|[a-f\d]{3}/i.exec(F.toString(16));
				if (!u) return [
					0,
					0,
					0
				];
				let [C] = u;
				C.length === 3 && (C = [...C].map((t) => t + t).join(""));
				let D = Number.parseInt(C, 16);
				return [
					D >> 16 & 255,
					D >> 8 & 255,
					D & 255
				];
			}
			hexToAnsi256(F) {
				return this.rgbToAnsi256(...this.hexToRgb(F));
			}
			ansi256ToAnsi(F) {
				if (F < 8) return 30 + F;
				if (F < 16) return 90 + (F - 8);
				let u, C, D;
				if (F >= 232) u = ((F - 232) * 10 + 8) / 255, C = u, D = u;
				else {
					F -= 16;
					let e = F % 36;
					u = Math.floor(F / 36) / 5, C = Math.floor(e / 6) / 5, D = e % 6 / 5;
				}
				let t = Math.max(u, C, D) * 2;
				if (t === 0) return 30;
				let E = 30 + (Math.round(D) << 2 | Math.round(C) << 1 | Math.round(u));
				return t === 2 && (E += 60), E;
			}
			rgbToAnsi(F, u, C) {
				return this.ansi256ToAnsi(this.rgbToAnsi256(F, u, C));
			}
			hexToAnsi(F) {
				return this.ansi256ToAnsi(this.hexToAnsi256(F));
			}
		}();
		G = "]";
		`${G}`;
	})))();
}
// ../../common/temp/node_modules/.pnpm/jackspeak@4.2.3/node_modules/jackspeak/dist/esm/index.js
var import___vite_browser_external$2, isValidValue, isValidOption, toEnvVal, fromEnvVal, valueType, joinTypes;
function init_esm$27() {
	return (init_esm$27 = __esmMin((() => {
		import___vite_browser_external$2 = require___vite_browser_external();
		init_index_min$1();
		require___vite_browser_external();
		isValidValue = (v, type, multi) => {
			if (multi) {
				if (!Array.isArray(v)) return false;
				return !v.some((v) => !isValidValue(v, type, false));
			}
			if (Array.isArray(v)) return false;
			return typeof v === type;
		};
		isValidOption = (v, vo) => !!vo && (Array.isArray(v) ? v.every((x) => isValidOption(x, vo)) : vo.includes(v));
		Math.min(process?.stdout?.columns ?? 80, 80);
		toEnvVal = (value, delim = "\n") => {
			const str = typeof value === "string" ? value : typeof value === "boolean" ? value ? "1" : "0" : typeof value === "number" ? String(value) : Array.isArray(value) ? value.map((v) => toEnvVal(v)).join(delim) : /* c8 ignore start */ void 0;
			if (typeof str !== "string") throw new Error(`could not serialize value to environment: ${JSON.stringify(value)}`, { cause: { code: "JACKSPEAK" } });
			/* c8 ignore stop */
			return str;
		};
		fromEnvVal = (env, type, multiple, delim = "\n") => multiple ? env ? env.split(delim).map((v) => fromEnvVal(v, type, false)) : [] : type === "string" ? env : type === "boolean" ? env === "1" : +env.trim();
		valueType = (v) => typeof v === "string" ? "string" : typeof v === "boolean" ? "boolean" : typeof v === "number" ? "number" : Array.isArray(v) ? `${joinTypes([...new Set(v.map((v) => valueType(v)))])}[]` : `${v.type}${v.multiple ? "[]" : ""}`;
		joinTypes = (types) => types.length === 1 && typeof types[0] === "string" ? types[0] : `(${types.join("|")})`;
		import___vite_browser_external$2.inspect.custom;
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+test@4.4.10_@swc+core@1.15.21_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24_9fc4b9153f801a5a71589a41d7f16932/node_modules/@tapjs/test/test-built/dist/esm/index.js
var import___vite_browser_external$1, _a, testFileExtensions, kInspect, copyInspect, copyToString, copyFunction, plugins_, plugins, preloaders, preimports, signature, applyPlugins, kPluginSet, kClass, Test;
function init_esm$28() {
	return (init_esm$28 = __esmMin((() => {
		init_esm$30();
		init_esm$8();
		init_esm$9();
		init_esm$10();
		init_esm$11();
		init_esm$12();
		init_esm$13();
		init_esm$14();
		init_esm$16();
		init_esm$17();
		init_esm$19();
		init_esm$21();
		init_esm$22();
		init_esm$23();
		init_esm$24();
		init_esm$25();
		init_esm$26();
		init_esm$27();
		import___vite_browser_external$1 = require___vite_browser_external();
		testFileExtensions = /* @__PURE__ */ new Set([
			"js",
			"cjs",
			"mjs",
			"tap"
		]);
		testFileExtensions.add("cts");
		testFileExtensions.add("jsx");
		testFileExtensions.add("mts");
		testFileExtensions.add("ts");
		testFileExtensions.add("tsx");
		kInspect = Symbol.for("nodejs.util.inspect.custom");
		copyInspect = (v) => ({ [kInspect]: (...args) => (0, import___vite_browser_external$1.inspect)(v, ...args) });
		copyToString = (v) => ({ toString: Object.assign(() => v.toString(), { toString: () => "function toString() { [native code] }" }) });
		copyFunction = (t, plug, v) => {
			const f = function(...args) {
				const thisArg = this === t || this === void 0 ? plug : this;
				const ret = v.apply(thisArg, args);
				return ret === thisArg && thisArg === plug ? t : ret;
			};
			const vv = Object.assign(Object.assign(f, v), copyToString(v), copyInspect(v));
			vv.prototype = v.prototype;
			const nameProp = Reflect.getOwnPropertyDescriptor(v, "name");
			if (nameProp) Reflect.defineProperty(f, "name", nameProp);
			return vv;
		};
		plugins = () => {
			if (plugins_) return plugins_;
			return plugins_ = [
				plugin$15,
				plugin$14,
				plugin$13,
				plugin$12,
				plugin$11,
				plugin$10,
				plugin$9,
				plugin$8,
				plugin$7,
				plugin$6,
				plugin$5,
				plugin$4,
				plugin$3,
				plugin$2,
				plugin$1,
				plugin
			];
		};
		preloaders = /* @__PURE__ */ new Set(["@tapjs/typescript/esm"]);
		preimports = /* @__PURE__ */ new Set(["@tapjs/typescript/import"]);
		[].sort((a, b) => preloaders.has(a) && !preloaders.has(b) ? -1 : !preloaders.has(a) && preloaders.has(b) ? 1 : 0);
		["@tapjs/mock/import", "@tapjs/typescript/import"].sort((a, b) => preimports.has(a) && !preimports.has(b) ? -1 : !preimports.has(a) && preimports.has(b) ? 1 : 0);
		["@tapjs/mock/loader", "@tapjs/typescript/esm"].sort((a, b) => preloaders.has(a) && !preloaders.has(b) ? -1 : !preloaders.has(a) && preloaders.has(b) ? 1 : 0);
		signature = `@tapjs/after
@tapjs/after-each
@tapjs/asserts
@tapjs/before
@tapjs/before-each
@tapjs/chdir
@tapjs/filter
@tapjs/fixture
@tapjs/intercept
@tapjs/mock
@tapjs/node-serialize
@tapjs/snapshot
@tapjs/spawn
@tapjs/stdin
@tapjs/typescript
@tapjs/worker`;
		applyPlugins = (base, plugs = plugins()) => {
			const ext = plugs.map((p) => p(base, base.options)).concat(base);
			const getCache = /* @__PURE__ */ new Map();
			const t = Object.create(new Proxy(base, {
				has(_, p) {
					for (const t of ext) if (Reflect.has(t, p)) return true;
					return false;
				},
				ownKeys() {
					const k = [];
					for (const t of ext) {
						const keys = Reflect.ownKeys(t);
						k.push(...keys);
					}
					return [...new Set(k)];
				},
				set(_, p, v) {
					let didSet = false;
					if (getCache.has(p)) getCache.delete(p);
					for (const t of ext) {
						let o = t;
						while (o) {
							const prop = Reflect.getOwnPropertyDescriptor(o, p);
							if (prop) {
								if (prop.set || prop.writable) {
									t[p] = v;
									didSet = true;
								}
								break;
							}
							o = Reflect.getPrototypeOf(o);
						}
					}
					if (!didSet) base[p] = v;
					return true;
				},
				get(_, p) {
					if (p === "parent") return base.parent?.t;
					if (getCache.has(p)) return getCache.get(p);
					for (const plug of ext) if (p in plug) {
						const v = plug[p];
						if (typeof v === "function") {
							if (getCache.has(v)) return getCache.get(v);
							const vv = copyFunction(t, plug, v);
							getCache.set(p, vv);
							getCache.set(v, vv);
							return vv;
						} else return v;
					}
				}
			}));
			Object.assign(base, { t });
			const top = {
				t,
				get pluginLoaded() {
					return (plugin) => {
						return plugs.includes(plugin);
					};
				},
				get plugins() {
					return [...plugs];
				}
			};
			ext.unshift(top);
			const tst = base[Symbol.toStringTag];
			Object.defineProperty(t, Symbol.toStringTag, {
				value: tst,
				configurable: true
			});
			Object.defineProperty(top, Symbol.toStringTag, {
				value: tst,
				configurable: true
			});
			return t;
		};
		kPluginSet = Symbol("@tapjs/test construction plugin set");
		kClass = Symbol("@tapjs/test construction class");
		Test = class extends TestBase {
			#Class;
			#pluginSet;
			/**
			* @param opts Test options for this instance
			*
			* @param __INTERNAL Extension option used by the subclasses created in
			* {@link @tapjs/test!index.Test#applyPlugin}.
			*
			* @internal
			*/
			constructor(opts, __INTERNAL = {
				[kPluginSet]: plugins(),
				[kClass]: _a
			}) {
				super(opts);
				this.#Class = __INTERNAL[kClass];
				const pluginSet = __INTERNAL[kPluginSet];
				this.#pluginSet = pluginSet;
				/* c8 ignore start */
				return applyPlugins(this, pluginSet);
			}
			/* c8 ignore stop */
			/**
			* The string signature of the plugins built into this Test class
			*/
			get pluginSignature() {
				return signature;
			}
			/**
			* Add a plugin at run-time.
			*
			* Creates a subclass of {@link @tapjs/test!index.Test} which has the
			* specified plugin, and which applies the plugin to all child tests it
			* creates.
			*
			* Typically, it's best to load plugins using configuration, set via the
			* `tap plugin <add|rm>` command.
			*
			* However, in some cases, for example while developing plugins or if a
			* certain plugin is only needed in a small number of tests, it can be
			* useful to apply it after the fact.
			*
			* This is best used sparingly, as it may result in poor typescript
			* compilation performance, which can manifest in slower test start-up times
			* and lag loading autocomplete in editors. If you find yourself calling
			* applyPlugin often, consider whether it'd be better to just add the plugin
			* to the entire test suite, so that it can be built up front.
			*
			* @group Plugin Management
			*/
			applyPlugin(plugin) {
				if (this.printedOutput) throw new Error("Plugins must be applied prior to any test output");
				if (this.#pluginSet.includes(plugin)) throw new Error("Plugin already applied");
				const p = plugin;
				const pluginSetExtended = this.#pluginSet.concat([p]);
				const extended = this;
				class TestExtended extends _a {
					constructor(opts, __INTERNAL = {
						[kPluginSet]: pluginSetExtended,
						[kClass]: TestExtended
					}) {
						super(opts, __INTERNAL);
					}
				}
				extended.#pluginSet = pluginSetExtended;
				extended.#Class = TestExtended;
				Object.defineProperty(TestExtended, "name", {
					value: "Test",
					configurable: true
				});
				return applyPlugins(extended, pluginSetExtended);
			}
			/**
			* Return true if the specified plugin is loaded. Asserts that the
			* test object in question implements the return value of the plugin.
			*
			* @group Plugin Management
			*/
			pluginLoaded(plugin) {
				return false;
			}
			/**
			* Return the set of plugins loaded by this Test
			*
			* @group Plugin Management
			*/
			get plugins() {
				return [];
			}
			test(...args) {
				const extra = parseTestArgs(...args);
				return this.sub(this.#Class, extra, this.test);
			}
			todo(...args) {
				const extra = parseTestArgs(...args);
				extra.todo = true;
				return this.sub(this.#Class, extra, this.todo);
			}
			skip(...args) {
				const extra = parseTestArgs(...args);
				extra.skip = true;
				return this.sub(this.#Class, extra, this.skip);
			}
		};
		_a = Test;
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+test@4.4.10_@swc+core@1.15.21_@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24_9fc4b9153f801a5a71589a41d7f16932/node_modules/@tapjs/test/dist/esm/index.js
function init_esm$29() {
	return (init_esm$29 = __esmMin((() => {
		init_esm$28();
	})))();
}
// ../../common/temp/node_modules/.pnpm/signal-exit@4.1.0/node_modules/signal-exit/dist/mjs/signals.js
var signals;
function init_signals() {
	return (init_signals = __esmMin((() => {
		signals = [];
		signals.push("SIGHUP", "SIGINT", "SIGTERM");
		if (process.platform !== "win32") signals.push("SIGALRM", "SIGABRT", "SIGVTALRM", "SIGXCPU", "SIGXFSZ", "SIGUSR2", "SIGTRAP", "SIGSYS", "SIGQUIT", "SIGIOT");
		if (process.platform === "linux") signals.push("SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT");
	})))();
}
// ../../common/temp/node_modules/.pnpm/signal-exit@4.1.0/node_modules/signal-exit/dist/mjs/index.js
var processOk, kExitEmitter, global, ObjectDefineProperty, Emitter, SignalExitBase, signalExitWrap, SignalExitFallback, SignalExit, process$1, onExit, load, unload;
function init_mjs$4() {
	return (init_mjs$4 = __esmMin((() => {
		init_signals();
		processOk = (process) => !!process && typeof process === "object" && typeof process.removeListener === "function" && typeof process.emit === "function" && typeof process.reallyExit === "function" && typeof process.listeners === "function" && typeof process.kill === "function" && typeof process.pid === "number" && typeof process.on === "function";
		kExitEmitter = Symbol.for("signal-exit emitter");
		global = globalThis;
		ObjectDefineProperty = Object.defineProperty.bind(Object);
		Emitter = class {
			emitted = {
				afterExit: false,
				exit: false
			};
			listeners = {
				afterExit: [],
				exit: []
			};
			count = 0;
			id = Math.random();
			constructor() {
				if (global[kExitEmitter]) return global[kExitEmitter];
				ObjectDefineProperty(global, kExitEmitter, {
					value: this,
					writable: false,
					enumerable: false,
					configurable: false
				});
			}
			on(ev, fn) {
				this.listeners[ev].push(fn);
			}
			removeListener(ev, fn) {
				const list = this.listeners[ev];
				const i = list.indexOf(fn);
				/* c8 ignore start */
				if (i === -1) return;
				/* c8 ignore stop */
				if (i === 0 && list.length === 1) list.length = 0;
				else list.splice(i, 1);
			}
			emit(ev, code, signal) {
				if (this.emitted[ev]) return false;
				this.emitted[ev] = true;
				let ret = false;
				for (const fn of this.listeners[ev]) ret = fn(code, signal) === true || ret;
				if (ev === "exit") ret = this.emit("afterExit", code, signal) || ret;
				return ret;
			}
		};
		SignalExitBase = class {};
		signalExitWrap = (handler) => {
			return {
				onExit(cb, opts) {
					return handler.onExit(cb, opts);
				},
				load() {
					return handler.load();
				},
				unload() {
					return handler.unload();
				}
			};
		};
		SignalExitFallback = class extends SignalExitBase {
			onExit() {
				return () => {};
			}
			load() {}
			unload() {}
		};
		SignalExit = class extends SignalExitBase {
			/* c8 ignore start */
			#hupSig = process$1.platform === "win32" ? "SIGINT" : "SIGHUP";
			/* c8 ignore stop */
			#emitter = new Emitter();
			#process;
			#originalProcessEmit;
			#originalProcessReallyExit;
			#sigListeners = {};
			#loaded = false;
			constructor(process) {
				super();
				this.#process = process;
				this.#sigListeners = {};
				for (const sig of signals) this.#sigListeners[sig] = () => {
					const listeners = this.#process.listeners(sig);
					let { count } = this.#emitter;
					/* c8 ignore start */
					const p = process;
					if (typeof p.__signal_exit_emitter__ === "object" && typeof p.__signal_exit_emitter__.count === "number") count += p.__signal_exit_emitter__.count;
					/* c8 ignore stop */
					if (listeners.length === count) {
						this.unload();
						const ret = this.#emitter.emit("exit", null, sig);
						/* c8 ignore start */
						const s = sig === "SIGHUP" ? this.#hupSig : sig;
						if (!ret) process.kill(process.pid, s);
					}
				};
				this.#originalProcessReallyExit = process.reallyExit;
				this.#originalProcessEmit = process.emit;
			}
			onExit(cb, opts) {
				/* c8 ignore start */
				if (!processOk(this.#process)) return () => {};
				/* c8 ignore stop */
				if (this.#loaded === false) this.load();
				const ev = opts?.alwaysLast ? "afterExit" : "exit";
				this.#emitter.on(ev, cb);
				return () => {
					this.#emitter.removeListener(ev, cb);
					if (this.#emitter.listeners["exit"].length === 0 && this.#emitter.listeners["afterExit"].length === 0) this.unload();
				};
			}
			load() {
				if (this.#loaded) return;
				this.#loaded = true;
				this.#emitter.count += 1;
				for (const sig of signals) try {
					const fn = this.#sigListeners[sig];
					if (fn) this.#process.on(sig, fn);
				} catch (_) {}
				this.#process.emit = (ev, ...a) => {
					return this.#processEmit(ev, ...a);
				};
				this.#process.reallyExit = (code) => {
					return this.#processReallyExit(code);
				};
			}
			unload() {
				if (!this.#loaded) return;
				this.#loaded = false;
				signals.forEach((sig) => {
					const listener = this.#sigListeners[sig];
					/* c8 ignore start */
					if (!listener) throw new Error("Listener not defined for signal: " + sig);
					/* c8 ignore stop */
					try {
						this.#process.removeListener(sig, listener);
					} catch (_) {}
					/* c8 ignore stop */
				});
				this.#process.emit = this.#originalProcessEmit;
				this.#process.reallyExit = this.#originalProcessReallyExit;
				this.#emitter.count -= 1;
			}
			#processReallyExit(code) {
				/* c8 ignore start */
				if (!processOk(this.#process)) return 0;
				this.#process.exitCode = code || 0;
				/* c8 ignore stop */
				this.#emitter.emit("exit", this.#process.exitCode, null);
				return this.#originalProcessReallyExit.call(this.#process, this.#process.exitCode);
			}
			#processEmit(ev, ...args) {
				const og = this.#originalProcessEmit;
				if (ev === "exit" && processOk(this.#process)) {
					if (typeof args[0] === "number") this.#process.exitCode = args[0];
					/* c8 ignore start */
					const ret = og.call(this.#process, ev, ...args);
					/* c8 ignore start */
					this.#emitter.emit("exit", this.#process.exitCode, null);
					/* c8 ignore stop */
					return ret;
				} else return og.call(this.#process, ev, ...args);
			}
		};
		process$1 = globalThis.process;
		({onExit, load, unload} = signalExitWrap(processOk(process$1) ? new SignalExit(process$1) : new SignalExitFallback()));
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/tap.js
var import___vite_browser_external, stdout, privSym, privateTAPCtor, instance, envFlag, piped, registered, autoend, TAP, shouldAutoend, autoendTimer, maybeAutoend, registerTimeoutListener, getTimeoutExtra, didProcessTimeout, onProcessTimeout, alarmKill, ignoreEPIPE, g, tap;
function init_tap() {
	return (init_tap = __esmMin((() => {
		init_esm$29();
		init_mjs();
		import___vite_browser_external = require___vite_browser_external();
		init_mjs$4();
		init_diags();
		init_implicit_end_sigil();
		init_proc();
		stdout = proc$1?.stdout;
		privSym = Symbol.for("TAP private constructor");
		privateTAPCtor = { [privSym]: true };
		instance = void 0;
		envFlag = (key) => env[key] === void 0 ? void 0 : env[key] === "1";
		piped = false;
		registered = false;
		autoend = false;
		TAP = class extends Test {
			/**
			* @internal
			*/
			constructor(priv, opts = {}) {
				/* c8 ignore start */
				if (priv !== privateTAPCtor) throw new Error("the TAP singleton should not be instantiated directly");
				const timeoutEnv = env.TAP_TIMEOUT || "30";
				/* c8 ignore stop */
				const timeout = Number(timeoutEnv) * 1e3;
				const options = {
					name: "TAP",
					diagnostic: envFlag("TAP_DIAG"),
					bail: envFlag("TAP_BAIL"),
					debug: envFlag("TAP_DEBUG") || /\btap\b/i.test(env["NODE_DEBUG"] || ""),
					omitVersion: envFlag("TAP_OMIT_VERSION"),
					preserveWhitespace: !envFlag("TAP_OMIT_WHITESPACE"),
					timeout,
					failTodo: envFlag("TAP_FAIL_TODO"),
					failSkip: envFlag("TAP_FAIL_SKIP"),
					failOnly: envFlag("TAP_FAIL_ONLY"),
					passes: envFlag("TAP_PASSES"),
					/* c8 ignore start */
					childId: Number(env.TAP_CHILD_ID) || 0,
					jobId: Number(env.TAP_JOB_ID) || 0,
					/* c8 ignore stop */
					...opts
				};
				super(options);
				instance = g[privSym] = this;
				this.on("idle", () => maybeAutoend());
				this.on("complete", (results) => this.#oncomplete(results));
				const td = this;
				const { teardown } = td;
				if (typeof teardown === "function") td.teardown = (...args) => {
					autoend = true;
					td.teardown = teardown;
					return td.teardown(...args);
				};
				this.runMain(() => {});
			}
			get registered() {
				return registered;
			}
			/**
			* register this tap instance as being in charge of the current process
			* ignore epipe errors, set exit code, etc.
			*
			* Happens automatically if piped to stdout.
			*/
			register() {
				if (registered) return;
				registered = true;
				registerTimeoutListener(this);
				ignoreEPIPE();
				proc$1?.once("beforeExit", () => {
					this.end(IMPLICIT);
				});
				proc$1?.once("exit", () => {
					if (!this.results) this.endAll();
				});
				const rootDomain = new Domain((er, type) => this.hookDomain.onerror(er, type));
				this.hook.onDestroy = () => rootDomain.destroy();
			}
			/* c8 ignore start */
			onbail(reason) {
				if (registered) {
					this.debug("bailout, exit 1");
					super.write(`Bail out!${reason ? " " + reason : ""}\n`);
				}
				super.onbail(reason);
				if (registered && this.context !== Symbol.for("tap.isRunner")) proc$1?.exit(1);
			}
			/* c8 ignore stop */
			/**
			* Just the normal Minipass.pipe method, but automatically registers
			* if the destination is stdout.
			*/
			pipe(dest, opts) {
				piped = true;
				if (stdout && dest === stdout) this.register();
				return super.pipe(dest, opts);
			}
			/**
			* Just the normal Minipass.write method, but automatically pipes
			* to stdout if not piped anywhere else.
			*/
			write(chunk) {
				if (!registered && !piped && stdout) this.pipe(stdout);
				return super.write(chunk);
			}
			#oncomplete(results) {
				if (!env.TAP_CHILD_ID) this.comment(this.counts.toJSON());
				this.comment(`time=${this.time}ms`);
				if (registered && proc$1 && !results.ok) {
					this.debug("TAP results not ok, setting exitCode", results);
					proc$1.exitCode = 1;
				}
			}
			/**
			* Similar to the normal {@link @tapjs/core!test-base.TestBase#timeout}, but
			* with the added feature that it will kill the process with `SIGALRM` if it
			* has been registered, and will decorate the diagnostics with some
			* information about currently running handles and requests, as these may be
			* the reason the process is not gracefully closing in time.
			*
			* The root test runner will time out if the process receives a `SIGALRM`
			* signal, or if it receives a timeout message via IPC or worker thread
			* channel.
			*/
			timeout(options = {
				expired: this.name,
				signal: null
			}) {
				const occ = this.occupied;
				const extra = Object.assign(getTimeoutExtra(options.signal), options);
				super.timeout(extra);
				/* c8 ignore start */
				if (occ) this.emit("timeout", extra);
				/* c8 ignore stop */
				/* c8 ignore start */
				if (registered) setTimeout(() => {
					didProcessTimeout = true;
					alarmKill();
				}, 1e4)?.unref?.();
				/* c8 ignore stop */
			}
			setTimeout(n) {
				const msg = {
					setTimeout: n,
					key: env.TAP_CHILD_KEY,
					child: env.TAP_CHILD_ID
				};
				proc$1?.send?.(msg);
				/* c8 ignore start */
				import___vite_browser_external.parentPort?.postMessage(msg);
				/* c8 ignore stop */
				return super.setTimeout(n);
			}
		};
		shouldAutoend = (instance) => !!autoend && !!instance?.idle;
		autoendTimer = void 0;
		maybeAutoend = () => {
			clearTimeout(autoendTimer);
			if (!shouldAutoend(instance)) return;
			autoendTimer = setTimeout(() => {
				clearTimeout(autoendTimer);
				if (shouldAutoend(instance)) autoendTimer = setTimeout(() => {
					clearTimeout(autoendTimer);
					if (shouldAutoend(instance)) {
						instance.end(IMPLICIT);
						autoend = false;
					}
				});
			});
		};
		registerTimeoutListener = (t) => {
			/* c8 ignore start */
			const oe = (_, sig) => {
				if (sig === "SIGALRM" && !didProcessTimeout) {
					onProcessTimeout(t, sig);
					onExit(oe);
					return true;
				}
			};
			/* c8 ignore stop */
			onExit(oe);
			const onMessage = (msg) => {
				if (msg && typeof msg === "object" && msg.tapAbort === "timeout" && msg.key === env.TAP_CHILD_KEY && msg.child === env.TAP_CHILD_ID) onProcessTimeout(t, "SIGALRM");
			};
			/* c8 ignore start */
			proc$1?.on("message", onMessage);
			import___vite_browser_external.parentPort?.on("message", onMessage);
			proc$1?.channel?.unref();
			import___vite_browser_external.parentPort?.unref();
			/* c8 ignore stop */
		};
		getTimeoutExtra = (signal = null) => {
			const p = process;
			/* c8 ignore start */
			const handles = (p._getActiveHandles() || []).filter(
				/* c8 ignore stop */
				(h) => h !== proc$1?.stdout && h !== proc$1?.stdin && h !== proc$1?.stderr
			);
			const requests = p._getActiveRequests();
			const extra = {
				at: void 0,
				signal
			};
			/* c8 ignore start */
			if (requests.length) extra.requests = requests.map((r) => {
				if (!r || typeof r !== "object") return r;
				const ret = { type: r.constructor.name };
				if (r.context) ret.context = r.context;
				return ret;
			});
			if (handles.length) extra.handles = handles.map((h) => {
				if (!h || typeof h !== "object") return h;
				const ret = { type: h.constructor.name };
				if (h.msecs) ret.msecs = h.msecs;
				if (h._events) ret.events = Object.keys(h._events);
				if (h._sockname) ret.sockname = h._sockname;
				if (h._connectionKey) ret.connectionKey = h._connectionKey;
				return ret;
			});
			/* c8 ignore stop */
			return extra;
		};
		didProcessTimeout = false;
		onProcessTimeout = (t, signal = null) => {
			/* c8 ignore start */
			if (didProcessTimeout) return;
			/* c8 ignore stop */
			didProcessTimeout = true;
			const extra = getTimeoutExtra(signal);
			/* c8 ignore start */
			if (!t.results) t.timeout(extra);
			else {
				if (extra.handles || extra.requests) {
					delete extra.signal;
					if (!extra.at) delete extra.at;
				}
				console.error(diags(extra));
			}
			setTimeout(() => alarmKill());
			/* c8 ignore stop */
		};
		alarmKill = () => {
			/* c8 ignore start */
			if (!import___vite_browser_external.isMainThread) return;
			/* c8 ignore stop */
			/* c8 ignore start */
			try {
				proc$1?.kill(proc$1?.pid, "SIGALRM");
			} catch {
				proc$1?.kill(proc$1?.pid, "SIGKILL");
			}
			const t = setTimeout(() => {
				proc$1?.kill(proc$1?.pid, "SIGKILL");
			}, 500);
			if (t.unref) t.unref();
		};
		ignoreEPIPE = () => {
			/* c8 ignore start */
			if (!stdout?.emit) return;
			/* c8 ignore stop */
			const emit = stdout.emit;
			stdout.emit = (ev, ...args) => {
				const er = args[0];
				if (ev === "error" && er?.code === "EPIPE") return false;
				return emit.call(stdout, ev, ...args);
			};
		};
		g = globalThis;
		tap = (opts) => instance ?? g[privSym] ?? new TAP(privateTAPCtor, opts);
	})))();
}
// ../../common/temp/node_modules/.pnpm/@tapjs+core@4.6.0_@swc+core@1.15.21_@types+node@24.12.0_react-dom@19.2.4_react@19.2.4__react@19.2.4/node_modules/@tapjs/core/dist/esm/index.js
function init_esm$30() {
	return (init_esm$30 = __esmMin((() => {
		init_base$1();
		init_extra_from_error();
		init_main_script();
		init_minimal();
		init_normalize_message_extra();
		init_parse_test_args();
		init_proc();
		init_spawn();
		init_stdin();
		init_tap_dir();
		init_tap_file();
		init_test_base();
		init_test_point();
		init_use_sync_hooks();
		init_worker();
		init_tap();
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap@21.8.0_@swc+core@1.15.21_@types+node@24.12.0_@types+react@19.2.14_react-dom@19.2.4__425aee875c4f6e4611287aa993cd666c/node_modules/tap/dist/esm/main.js
var t, bailout, comment, end, fail, pass, plan, pragma, skip, stdinOnly, test, timeout, todo, only, after, before, afterEach, beforeEach, ok, notOk, not, type, same, notSame, strictNotSame, has, notHas, hasStrict, notHasStrict, match, notMatch, matchOnly, notMatchOnly, matchStrict, notMatchStrict, matchOnlyStrict, notMatchOnlyStrict, throws, doesNotThrow, emits, error, mockRequire, mockImport, createMock, captureFn, capture, intercept, matchSnapshot, spawn, stdin, worker, testdir, fixture;
function init_main() {
	return (init_main = __esmMin((() => {
		init_esm$30();
		init_esm$29();
		t = tap();
		({bailout, comment, end, fail, pass, plan, pragma, skip, stdinOnly, test, timeout, todo} = t);
		({only} = t);
		({after} = t);
		({before} = t);
		({afterEach} = t);
		({beforeEach} = t);
		({ok, notOk, not, type, same, notSame, strictNotSame, has, notHas, hasStrict, notHasStrict, match, notMatch, matchOnly, notMatchOnly, matchStrict, notMatchStrict, matchOnlyStrict, notMatchOnlyStrict, throws, doesNotThrow, emits, error} = t);
		({mockRequire, mockImport, createMock} = t);
		({captureFn, capture, intercept} = t);
		({matchSnapshot} = t);
		({spawn} = t);
		({stdin} = t);
		({worker} = t);
		({testdir, fixture} = t);
	})))();
}
// ../../common/temp/node_modules/.pnpm/tap@21.8.0_@swc+core@1.15.21_@types+node@24.12.0_@types+react@19.2.14_react-dom@19.2.4__425aee875c4f6e4611287aa993cd666c/node_modules/tap/dist/esm/index.js
function init_esm$31() {
	return (init_esm$31 = __esmMin((() => {
		init_main();
	})))();
}
// ../../core/blong-realm/meta/model/blongDocModel.test.ts
function init_blongDocModel_test() {
	return (init_blongDocModel_test = __esmMin((() => {
		init_esm$31();
		init_blongDocModel();
		test("the blong.doc model declares the API docs card page", async (t) => {
			const spec = await blongDocModel_default()();
			t.equal(spec.subject, "blong");
			t.equal(spec.object, "doc");
			t.equal(spec.objectTitle, "API docs");
			t.equal(spec.subjectTitle, "Observe");
			t.equal(spec.menu?.title, "API docs");
			t.equal(spec.menu?.icon, "pi pi-book");
			t.equal(spec.keyField, "docId");
			t.equal(spec.nameField, "docName");
			t.equal(spec.browser?.detail, false);
			t.equal(spec.browser?.permission?.browse, "blong.doc.find");
			t.same(spec.browser?.toolbar, [], "there is no CRUD toolbar");
			const doc = spec.schema.properties.doc;
			t.equal(doc.widget.view, "grid", "the table uses the card grid view");
			t.same(doc.widget.columns, [
				"docName",
				"docRealm",
				"docDeployment",
				"docVersion",
				"docUrl"
			]);
			t.equal(doc.properties.docName?.filter, true);
			t.equal(doc.properties.docName?.sort, true);
			t.same(doc.properties.docUrl?.widget, {
				type: "link",
				label: "Open API docs"
			});
			t.end();
		});
	})))();
}
init_blongDocModel_test();
