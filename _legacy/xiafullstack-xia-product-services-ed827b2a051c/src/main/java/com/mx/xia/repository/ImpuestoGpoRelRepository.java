package com.mx.xia.repository;

import java.util.List;

import javax.transaction.Transactional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.mx.xia.entity.ImpuestoGpoRel;
import com.mx.xia.model.DesImpuestoGpoRelVO;

@Repository
@Transactional
public interface ImpuestoGpoRelRepository extends JpaRepository<ImpuestoGpoRel, Integer>{

	@Query("SELECT new com.mx.xia.model.DesImpuestoGpoRelVO("
			+ " g.id as idGpo,"
			+ " g.nombreGpo as nombreGpo,"
			+ " g.descripcion as decripcionGpo,"
			+ " p.flag as flag,"
			+ " i.id as idImpuesto,"
			+ " i.tipoImpuesto as tipoImpuesto,"
			+ " i.descripcion as descripcionImp,"
			+ " i.claveImpuesto as claveImpuesto,"
			+ " i.porcentaje as porcentaje,"
			+ " i.aplicacion as aplicacion"
			+ ") "
			+ "FROM ImpuestoGpoRel p "
			+ "JOIN Impuesto i ON i.id = p.idImpuesto "
			+ "JOIN ImpuestoGpo g ON g.id = p.idImpuestoGpo "
			+ "JOIN ImpuestoProdGpo pg ON pg.idImpuestoGpoRel = g.id "
			+ "WHERE pg.idProd = :idProd")
	List<DesImpuestoGpoRelVO> getImpuestoById(@Param("idProd") int idProd);

}
