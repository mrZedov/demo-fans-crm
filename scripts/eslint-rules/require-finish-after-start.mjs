export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ensure this.logger.start() is called once and this.logger.finish() is present',
    },
    messages: {
      multipleStarts: '`this.logger.start()` should only be called once per method.',
      missingFinish: '`this.logger.finish()` must be called if `start()` is used.',
    },
  },

  create(context) {
    let startCallCount = 0;
    let hasFinishCall = false;

    return {
      MethodDefinition() {
        startCallCount = 0;
        hasFinishCall = false;
      },

      CallExpression(node) {
        if (
          node.callee.type === 'MemberExpression' &&
          node.callee.object.type === 'MemberExpression' &&
          node.callee.object.object.type === 'ThisExpression' &&
          node.callee.object.property.name === 'logger'
        ) {
          const methodName = node.callee.property.name;
          if (methodName === 'start') {
            startCallCount++;
          }
          if (methodName === 'finish') {
            hasFinishCall = true;
          }
        }
      },

      'MethodDefinition:exit'(node) {
        if (startCallCount > 1) {
          context.report({node, messageId: 'multipleStarts'});
        } else if (startCallCount === 1 && !hasFinishCall) {
          context.report({node, messageId: 'missingFinish'});
        }
      },
    };
  },
};
