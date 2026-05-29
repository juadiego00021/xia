package com.mx.xia.repository;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.xia.entity.Impuesto;
import com.mx.xia.entity.ImpuestoGpo;
import com.mx.xia.entity.ImpuestoGpoRel;
import com.mx.xia.entity.ImpuestoProdGpo;

@Repository
@Transactional
public interface ImpuestoProdGpoRepository extends JpaRepository<ImpuestoProdGpo, Integer>{

}
