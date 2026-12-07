'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	compareFaces: { path: "/rest/face_similarity", method: "POST" },
	detectFaces: { path: "/rest/face_detection", method: "POST" },
	blurFaces: { path: "/rest/face_blur", method: "POST" },
};

/** 얼굴 유사도 비교 */
function compareFaces(input, options) {
	return request(OPS.compareFaces, input, options);
}

/** 이미지 얼굴 인식 */
function detectFaces(input, options) {
	return request(OPS.detectFaces, input, options);
}

/** 얼굴 모자이크 처리 */
function blurFaces(input, options) {
	return request(OPS.blurFaces, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		compareFaces: bind(compareFaces),
		detectFaces: bind(detectFaces),
		blurFaces: bind(blurFaces),
	};
}

module.exports = compareFaces;
module.exports.default = compareFaces;
Object.assign(module.exports, { compareFaces, detectFaces, blurFaces, createClient, ApickError });
