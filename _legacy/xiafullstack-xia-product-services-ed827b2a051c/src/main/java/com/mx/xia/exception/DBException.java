package com.mx.xia.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

import lombok.Getter;

/**
 * The Class BadRequestException.
 */
@Getter
@ResponseStatus(value = HttpStatus.BAD_REQUEST) // 400
public class DBException extends RuntimeException {

	/** The Constant serialVersionUID. */
	private static final long serialVersionUID = 1L;

	public DBException(String exception) {
		super(exception);
	}
}
