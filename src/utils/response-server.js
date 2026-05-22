class ResponseServer {
  static templateResponse = (res, statusCode, status, message, data) => {
    if (!message) {
      return res
        .status(statusCode)
        .json({
          code: statusCode,
          status,
          data,
        })
        .end();
    }

    return res
      .status(statusCode)
      .json({
        code: statusCode,
        status,
        message,
        data,
      })
      .end();
  };

  static success(res, statusCode = 200, data, message) {
    return this.templateResponse(res, statusCode, 'success', message, data);
  }

  static fail(res, statusCode = 400, message, data) {
    return this.templateResponse(res, statusCode, 'failed', message, data);
  }

  static unauthorized(res, statusCode = 401, status, message) {
    return this.templateResponse(res, statusCode, status, message, null);
  }
}
export default ResponseServer;
